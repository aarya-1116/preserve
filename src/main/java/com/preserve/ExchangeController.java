package com.preserve;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.sql.Date;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;
import static com.preserve.Util.*;

/**
 * Shop Exchange: a shop with surplus stock posts an OFFER, a shop that needs stock posts a REQUEST.
 * Only shops that are nearby (distance or same pincode/city) see each other. Contact details are shown
 * so the shop owners can talk directly; stock moves in the app only after both sides agree.
 */
@RestController
@RequestMapping("/api/exchange")
public class ExchangeController {
  private final JdbcTemplate jdbc;
  private final ApiController api;

  public ExchangeController(JdbcTemplate jdbc, ApiController api) { this.jdbc = jdbc; this.api = api; }

  static ResponseStatusException bad(String m) { return new ResponseStatusException(HttpStatus.BAD_REQUEST, m); }
  static String str(Object o) { return o == null ? "" : o.toString().trim(); }

  private Map<String, Object> myShop(long uid, long shopId) {
    List<Map<String, Object>> l = rows(jdbc, "SELECT * FROM shops WHERE id=? AND owner_id=?", shopId, uid);
    if (l.isEmpty()) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This shop is not yours");
    return l.get(0);
  }

  private void needPhone(Map<String, Object> shop) {
    if (str(shop.get("phone")).isEmpty()) throw bad("Add your contact phone number in My Shops first, so the other shop can call you");
  }

  static double km(double la1, double lo1, double la2, double lo2) {
    double dLa = Math.toRadians(la2 - la1), dLo = Math.toRadians(lo2 - lo1);
    double h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(Math.toRadians(la1)) * Math.cos(Math.toRadians(la2)) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }

  /** Open offers or requests of OTHER shops that are near this shop. */
  @GetMapping("/listings")
  public List<Map<String, Object>> nearby(@RequestAttribute("uid") long uid, @RequestParam long shopId, @RequestParam String kind,
                                          @RequestParam(defaultValue = "10") double radius) {
    Map<String, Object> me = myShop(uid, shopId);
    LocalDate today = LocalDate.now();
    List<Map<String, Object>> out = new ArrayList<>();
    for (Map<String, Object> l : rows(jdbc, "SELECT l.*, s.name AS shop_name, s.phone AS phone, s.area AS area, s.pincode AS pincode, s.city AS city, s.lat AS lat, s.lng AS lng "
        + "FROM listings l JOIN shops s ON s.id=l.shop_id WHERE l.kind=? AND l.status='OPEN' AND l.qty_left>0 AND l.shop_id<>? AND l.expiry_date>=? ORDER BY l.expiry_date",
        kind.toUpperCase(), shopId, Date.valueOf(today))) {
      Double d = (me.get("lat") != null && l.get("lat") != null) ? km(num(me.get("lat")), num(me.get("lng")), num(l.get("lat")), num(l.get("lng"))) : null;
      boolean samePin = !str(me.get("pincode")).isEmpty() && str(me.get("pincode")).equals(str(l.get("pincode")));
      boolean sameCity = !str(me.get("city")).isEmpty() && str(me.get("city")).equalsIgnoreCase(str(l.get("city")));
      boolean ok = d != null ? d <= radius : (radius <= 5 ? samePin : (samePin || sameCity));
      if (!ok) continue;
      l.put("distanceKm", d == null ? null : Math.round(d * 10) / 10.0);
      l.put("near", samePin ? "SAME_PIN" : sameCity ? "SAME_CITY" : "OTHER");
      l.put("daysLeft", ChronoUnit.DAYS.between(today, ld(l.get("expiry_date"))));
      l.remove("lat"); l.remove("lng");
      Integer c = jdbc.queryForObject("SELECT COUNT(*) FROM responses WHERE listing_id=? AND from_shop_id=?", Integer.class, l.get("id"), shopId);
      l.put("responded", c != null && c > 0);
      out.add(l);
    }
    out.sort((x, y) -> {
      Object a = x.get("distanceKm"), b = y.get("distanceKm");
      double da = a == null ? 9999 : num(a), db = b == null ? 9999 : num(b);
      return Double.compare(da, db);
    });
    return out;
  }

  @PostMapping("/listings")
  public Map<String, Object> create(@RequestAttribute("uid") long uid, @RequestBody Map<String, Object> b) {
    long shopId = lng(b.get("shopId"));
    needPhone(myShop(uid, shopId));
    String kind = str(b.get("kind")).toUpperCase();
    if (!kind.equals("OFFER") && !kind.equals("REQUEST")) throw bad("Unknown type");
    String name = str(b.get("productName")), cat = str(b.get("category"));
    int q = (int) num(b.get("quantity"));
    if (name.isEmpty() || q <= 0) throw bad("Product name and quantity are required");
    LocalDate exp = str(b.get("expiryDate")).isEmpty() ? LocalDate.now().plusDays(7) : LocalDate.parse(str(b.get("expiryDate")));
    if (kind.equals("OFFER") && !exp.isAfter(LocalDate.now())) throw bad("Only stock that is still before its expiry date can be listed");
    String note = str(b.get("note"));
    if (note.length() > 290) note = note.substring(0, 290);
    long id = insert(jdbc, "INSERT INTO listings(shop_id,kind,product_name,category,quantity,qty_left,price,mrp,expiry_date,note,status,created_on) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
        shopId, kind, name, cat.isEmpty() ? "Other" : cat, q, q, num(b.get("price")), num(b.get("mrp")), Date.valueOf(exp), note, "OPEN", Date.valueOf(LocalDate.now()));
    return Map.of("id", id);
  }

  @PostMapping("/listings/{id}/respond")
  public Map<String, Object> respond(@RequestAttribute("uid") long uid, @PathVariable long id, @RequestBody Map<String, Object> b) {
    long shopId = lng(b.get("shopId"));
    needPhone(myShop(uid, shopId));
    List<Map<String, Object>> ls = rows(jdbc, "SELECT * FROM listings WHERE id=? AND status='OPEN'", id);
    if (ls.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "This post is no longer open");
    Map<String, Object> l = ls.get(0);
    if (lng(l.get("shop_id")) == shopId) throw bad("You cannot reply to your own post");
    int q = (int) num(b.get("quantity"));
    if (q <= 0 || q > lng(l.get("qty_left"))) throw bad("Quantity must be between 1 and " + l.get("qty_left"));
    Integer c = jdbc.queryForObject("SELECT COUNT(*) FROM responses WHERE listing_id=? AND from_shop_id=? AND status IN ('PENDING','ACCEPTED')", Integer.class, id, shopId);
    if (c != null && c > 0) throw bad("You already replied to this post");
    String msg = str(b.get("message"));
    if (msg.length() > 290) msg = msg.substring(0, 290);
    long rid = insert(jdbc, "INSERT INTO responses(listing_id,from_shop_id,quantity,message,status,created_on) VALUES(?,?,?,?,?,?)",
        id, shopId, q, msg, "PENDING", Date.valueOf(LocalDate.now()));
    return Map.of("id", rid);
  }

  /** The shop that created the post accepts or rejects a reply. */
  @PostMapping("/responses/{id}/decide")
  public Map<String, Object> decide(@RequestAttribute("uid") long uid, @PathVariable long id, @RequestBody Map<String, Object> b) {
    List<Map<String, Object>> r = rows(jdbc, "SELECT r.id AS rid, r.quantity AS q, r.status AS st, l.id AS lid, l.qty_left AS left_qty FROM responses r "
        + "JOIN listings l ON l.id=r.listing_id JOIN shops s ON s.id=l.shop_id WHERE r.id=? AND s.owner_id=?", id, uid);
    if (r.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Reply not found");
    Map<String, Object> x = r.get(0);
    if (!"PENDING".equals(x.get("st"))) throw bad("Already decided");
    boolean accept = Boolean.TRUE.equals(b.get("accept")) || "true".equals(str(b.get("accept")));
    if (accept) {
      if (lng(x.get("q")) > lng(x.get("left_qty"))) throw bad("Not enough quantity left in this post");
      jdbc.update("UPDATE listings SET qty_left=qty_left-? WHERE id=?", x.get("q"), x.get("lid"));
      jdbc.update("UPDATE listings SET status='CLOSED' WHERE id=? AND qty_left<=0", x.get("lid"));
    }
    jdbc.update("UPDATE responses SET status=? WHERE id=?", accept ? "ACCEPTED" : "REJECTED", id);
    return Map.of("ok", true);
  }

  /** The supplier hands over the goods: stock is deducted from the supplier and added to the receiver. */
  @PostMapping("/responses/{id}/complete")
  public Map<String, Object> complete(@RequestAttribute("uid") long uid, @PathVariable long id) {
    List<Map<String, Object>> r = rows(jdbc, "SELECT r.id AS rid, r.quantity AS q, r.status AS st, r.from_shop_id AS rshop, l.shop_id AS pshop, l.kind AS kind, "
        + "l.product_name AS pname, l.category AS cat, l.price AS price, l.mrp AS mrp, l.expiry_date AS expiry FROM responses r JOIN listings l ON l.id=r.listing_id WHERE r.id=?", id);
    if (r.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Reply not found");
    Map<String, Object> x = r.get(0);
    if (!"ACCEPTED".equals(x.get("st"))) throw bad("Only accepted deals can be completed");
    boolean offer = "OFFER".equals(x.get("kind"));
    long supplier = offer ? lng(x.get("pshop")) : lng(x.get("rshop")), receiver = offer ? lng(x.get("rshop")) : lng(x.get("pshop"));
    myShop(uid, supplier);
    int q = (int) lng(x.get("q"));
    List<Map<String, Object>> p = rows(jdbc, "SELECT * FROM products WHERE shop_id=? AND LOWER(name)=LOWER(?)", supplier, x.get("pname"));
    if (p.isEmpty()) throw bad("This product is not in your inventory. Add it first, then complete the hand-over");
    long pid = lng(p.get(0).get("id"));
    List<Map<String, Object>> bts = rows(jdbc, "SELECT id, remaining, expiry_date FROM stock_batches WHERE product_id=? AND remaining>0 ORDER BY expiry_date, id", pid);
    long have = 0;
    for (Map<String, Object> bt : bts) have += lng(bt.get("remaining"));
    if (have < q) throw bad("You have only " + have + " units in stock");
    LocalDate expiry = ld(bts.get(0).get("expiry_date"));
    int need = q;
    for (Map<String, Object> bt : bts) {
      if (need <= 0) break;
      int take = (int) Math.min(need, lng(bt.get("remaining")));
      jdbc.update("UPDATE stock_batches SET remaining=remaining-? WHERE id=?", take, bt.get("id"));
      need -= take;
    }
    String cat = (String) p.get(0).get("category");
    double mrp = num(x.get("mrp")) > 0 ? num(x.get("mrp")) : num(p.get(0).get("price"));
    if (offer) expiry = ld(x.get("expiry"));
    if (expiry.isBefore(LocalDate.now())) expiry = LocalDate.now();
    api.addStock(receiver, (String) x.get("pname"), cat, mrp, q, expiry, null);
    double value = Math.round(q * num(x.get("price")));
    jdbc.update("INSERT INTO interventions(product_id,shop_id,type,discount_pct,start_date,stock_before,predicted_leftover,baseline_daily,status,units_sold,units_saved,kg_saved,value_recovered,completed_date,note,source) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        pid, supplier, "EXCHANGE", 0, Date.valueOf(LocalDate.now()), have, q, 0.0, "COMPLETED", q, q,
        Math.round(q * ForecastService.kg(cat) * 10) / 10.0, value, Date.valueOf(LocalDate.now()), "Shop Exchange hand-over", "OWN");
    jdbc.update("UPDATE responses SET status='COMPLETED' WHERE id=?", id);
    return Map.of("ok", true, "units", q);
  }

  @PostMapping("/listings/{id}/close")
  public Map<String, Object> close(@RequestAttribute("uid") long uid, @PathVariable long id) {
    List<Map<String, Object>> l = rows(jdbc, "SELECT l.id FROM listings l JOIN shops s ON s.id=l.shop_id WHERE l.id=? AND s.owner_id=?", id, uid);
    if (l.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Post not found");
    jdbc.update("UPDATE listings SET status='CLOSED' WHERE id=?", id);
    return Map.of("ok", true);
  }

  /** My own posts (with replies received) and the replies I sent to other shops. */
  @GetMapping("/mine")
  public Map<String, Object> mine(@RequestAttribute("uid") long uid, @RequestParam long shopId) {
    myShop(uid, shopId);
    List<Map<String, Object>> posts = rows(jdbc, "SELECT * FROM listings WHERE shop_id=? ORDER BY id DESC", shopId);
    for (Map<String, Object> l : posts) {
      List<Map<String, Object>> rs = rows(jdbc, "SELECT r.*, s.name AS shop_name, s.phone AS phone, s.area AS area FROM responses r JOIN shops s ON s.id=r.from_shop_id WHERE r.listing_id=? ORDER BY r.id DESC", l.get("id"));
      for (Map<String, Object> r : rs) r.put("canComplete", "ACCEPTED".equals(r.get("status")) && "OFFER".equals(l.get("kind")));
      l.put("responses", rs);
    }
    List<Map<String, Object>> replies = rows(jdbc, "SELECT r.*, l.kind AS kind, l.product_name AS product_name, l.price AS price, l.expiry_date AS expiry_date, s.name AS shop_name, s.phone AS phone, s.area AS area "
        + "FROM responses r JOIN listings l ON l.id=r.listing_id JOIN shops s ON s.id=l.shop_id WHERE r.from_shop_id=? ORDER BY r.id DESC", shopId);
    for (Map<String, Object> r : replies) r.put("canComplete", "ACCEPTED".equals(r.get("status")) && "REQUEST".equals(r.get("kind")));
    Map<String, Object> m = new LinkedHashMap<>();
    m.put("posts", posts); m.put("replies", replies);
    return m;
  }
}
