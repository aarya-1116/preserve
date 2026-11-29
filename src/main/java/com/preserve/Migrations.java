package com.preserve;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import java.sql.Date;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import static com.preserve.Util.*;

/** Adds new columns to databases created by the first version (safe to run every start) and seeds demo neighbour shops. */
@Component
@Order(1)
public class Migrations implements CommandLineRunner {
  private final JdbcTemplate jdbc;
  Migrations(JdbcTemplate jdbc) { this.jdbc = jdbc; }

  @Override
  public void run(String... args) {
    for (String sql : new String[]{
        "ALTER TABLE shops ADD COLUMN phone VARCHAR(20)", "ALTER TABLE shops ADD COLUMN area VARCHAR(120)",
        "ALTER TABLE shops ADD COLUMN pincode VARCHAR(10)", "ALTER TABLE shops ADD COLUMN lat DOUBLE", "ALTER TABLE shops ADD COLUMN lng DOUBLE",
        "ALTER TABLE interventions ADD COLUMN batch_id BIGINT", "ALTER TABLE interventions ADD COLUMN note VARCHAR(300)",
        "ALTER TABLE interventions ADD COLUMN source VARCHAR(10)"}) {
      try { jdbc.execute(sql); } catch (Exception ignore) { /* column already exists */ }
    }
  }

  /** Demo data for the Shop Exchange: two nearby shops and one far away shop with a few offers/requests. */
  @Component
  @Order(3)
  static class ExchangeSeed implements CommandLineRunner {
    private final JdbcTemplate jdbc;
    ExchangeSeed(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override
    public void run(String... args) {
      Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM listings", Integer.class);
      List<Map<String, Object>> demo = rows(jdbc, "SELECT id FROM shops WHERE code='S005'");
      if ((n != null && n > 0) || demo.isEmpty()) return;
      jdbc.update("UPDATE shops SET phone=?, area=?, pincode=?, lat=?, lng=? WHERE code='S005'", "9000000005", "Sector 15", "121007", 28.4089, 77.3178);
      long a = seedShop("sharma@preserve.com", "Sharma Kirana Store", "Faridabad", "Sector 16", "121002", "9000000001", 28.4150, 77.3200, "SH-D1");
      long b = seedShop("gupta@preserve.com", "Gupta General Mart", "Faridabad", "NIT 5", "121001", "9000000002", 28.3920, 77.3100, "SH-D2");
      seedShop("verma@preserve.com", "Verma Mart", "Gurugram", "Sector 29", "122001", "9000000003", 28.4595, 77.0266, "SH-D3");
      LocalDate t = LocalDate.now();
      listing(a, "OFFER", "Britannia Good Day Cashew", "Biscuits", 80, 18, 30, t.plusDays(9), "Sealed cartons, pickup from shop");
      listing(b, "OFFER", "Real Fruit Juice 1L", "Beverages", 40, 55, 110, t.plusDays(6), "Can deliver within 3 km");
      listing(b, "REQUEST", "Aashirvaad Atta 5kg", "Staples", 20, 230, 260, t.plusDays(5), "Need urgently for festival rush");
    }

    private long seedShop(String email, String name, String city, String area, String pin, String phone, double lat, double lng, String code) {
      long uid = insert(jdbc, "INSERT INTO users(name,email,password_hash) VALUES(?,?,?)", name + " Owner", email, new BCryptPasswordEncoder().encode("demo123"));
      long sid = insert(jdbc, "INSERT INTO shops(code,name,city,owner_id) VALUES(?,?,?,?)", code, name, city, uid);
      jdbc.update("UPDATE shops SET phone=?, area=?, pincode=?, lat=?, lng=? WHERE id=?", phone, area, pin, lat, lng, sid);
      return sid;
    }

    private void listing(long shop, String kind, String name, String cat, int q, double price, double mrp, LocalDate exp, String note) {
      jdbc.update("INSERT INTO listings(shop_id,kind,product_name,category,quantity,qty_left,price,mrp,expiry_date,note,status,created_on) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
          shop, kind, name, cat, q, q, price, mrp, Date.valueOf(exp), note, "OPEN", Date.valueOf(LocalDate.now()));
    }
  }
}
