const LS = localStorage;
let LANG = LS.lang || 'en';
let THEME = LS.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.theme = THEME;

const I = {
en: {
 app:'PreServe', tag:'Predict food waste before it happens', nav_dashboard:'Dashboard', nav_inventory:'Inventory', nav_actions:'Actions', nav_insights:'Insights', nav_impact:'Impact', nav_shops:'My Shops', logout:'Logout',
 login:'Login', register:'Create account', email:'Email', password:'Password (min 6)', name:'Your name', shopName:'Shop name', city:'City', noAcc:"New here? Create an account", haveAcc:'Already registered? Login', demo:'Demo: demo@preserve.com / demo123',
 loading:'Loading...', error:'Something went wrong', save:'Save', cancel:'Cancel', close:'Close', view:'View', units:'units', days:'days', day:'Day {n}', none:'None',
 d_title:'Dashboard', d_sub:'AI waste-risk overview of your shop', d_msg:'{n} products are at high risk of becoming unsold', d_ok:'No product is at high risk right now',
 s_products:'Products', s_units:'Units in stock', s_value:'Stock value', s_var:'Value at risk', s_risky:'High-risk products', s_active:'Active actions',
 d_dist:'Risk distribution', d_top:'Top at-risk products (by value)', d_reorder:'Reorder / stock-out alerts', d_noreorder:'No reorder needed now',
 i_title:'Inventory', i_add:'+ Add product', i_import:'Import CSV', i_search:'Search product...', i_all:'All', i_cat:'Category', i_price:'Price (₹)', i_qty:'Quantity', i_exp:'Expiry date', i_est:'Expected daily sales (optional)',
 i_stock:'Stock', i_left:'Days to expiry', i_avg:'AI daily sales', i_risk:'Risk', i_leftover:'Predicted leftover', i_sell:'Sells out in', i_addstock:'Add stock', i_sale:'Record sale', i_promo:'Promotion active', i_date:'Date',
 i_csvhelp:'CSV columns: name,category,price,quantity,days_remaining,est_daily(optional). First row = header.', i_imported:'{n} products imported',
 i_eval:'AI evaluation of new stock', i_next3:'Expected sales — next 3 days', i_sellout:'Stock will sell out in about {n} days (around {d})', i_selloutfar:'Stock will last more than {n} days', i_noleft:'No leftover expected before expiry',
 p_waste:'Waste probability', p_score:'Risk score', p_exp:'Expected sales before expiry', p_left:'Predicted unsold', p_fore:'Sales history and AI forecast', p_month:'Past sales by month (avg/day)', p_recs:'AI recommendations',
 p_batches:'Stock batches', p_expiry:'Expiry', p_trend:'Demand trend', p_basis:'Forecast basis', p_ly:'Last year (same season)', p_lyna:'No last-year data yet', p_promo:'Promotion uplift', p_start:'Start this action', p_disc:'Discount %', p_hist:'History', p_fc:'AI forecast',
 TREND_UP:'Rising', TREND_DOWN:'Falling', TREND_STABLE:'Stable', BASIS_HISTORY:'Own sales history', BASIS_ESTIMATE:'Your estimate (new product)', BASIS_CATEGORY:'Category average (new product)', BASIS_DEFAULT:'Default (new product)',
 LOW:'Low', MEDIUM:'Medium', HIGH:'High', VERY_HIGH:'Very high', NONE:'Out of stock',
 r_NORMAL:'Sales are healthy. Continue normal selling.', r_DISCOUNT:'Give a {pct}% discount/promotion now — expected to clear about {saved} units that would otherwise go unsold.',
 r_BUNDLE:'Create a bundle offer with a fast-selling product from the same category.', r_VISIBILITY:'Move it to the front/eye-level shelf with a sign (past tests: about +{pct}% sales).',
 r_TRANSFER:'Transfer about {units} units to another branch with higher demand.', r_REORDER:'Stock will finish in about {days} days. Reorder about {qty} units by {by}.',
 r_REORDER_NOW:'Out of stock! Reorder about {qty} units immediately.', r_SEASON_UP:'Season effect: demand rises about {pct}% next month — plan stock.', r_SEASON_DOWN:'Season effect: demand falls about {pct}% next month — avoid over-ordering.',
 r_NEW_BASIS:'New product: forecast uses a category average or your estimate. It becomes more accurate as you record sales.', URGENT:'URGENT', SOON:'SOON',
 a_title:'Action tracking', a_sub:'Record what you did and measure the result', a_type:'Action', a_status:'Status', a_saved:'Units saved', a_complete:'Mark complete', a_sold:'Units sold since action', a_none:'No actions yet. Start one from a product page.',
 DISCOUNT:'Discount', PROMOTION:'Promotion', BUNDLE:'Bundle offer', VISIBILITY:'Better visibility', TRANSFER:'Transfer', ACTIVE:'Active', COMPLETED:'Completed',
 n_title:'Insights: seasonality and past demand', n_sub:'Month-wise demand index by category (1.0 = normal). Purple bars = your real sales data.', n_idx:'Seasonal index', n_real:'Your avg daily sales', n_now:'Current month',
 m_title:'Impact dashboard', m_sub:'Measured from the actions recorded on PreServe', m_prods:'Products saved from waste', m_kg:'Food saved (kg)', m_val:'Inventory value recovered', m_int:'Interventions', m_done:'Completed', m_public:'Public impact profile', m_scan:'Scan to see this shop’s food-waste prevention impact', m_open:'Open public page',
 h_title:'My shops', h_add:'Add new shop', h_cur:'Current', h_use:'Use this shop', h_code:'Shop code', pub_badge:'Food Waste Prevention Partner', pub_kg:'kg potentially wasted food prevented', pub_pr:'products saved', pub_val:'inventory value recovered', pub_act:'prevention actions', pub_note:'These numbers are generated from actions recorded on the PreServe platform.',
 Biscuits:'Biscuits',Snacks:'Snacks',Cereals:'Cereals',Dairy:'Dairy',Beverages:'Beverages',Sauces:'Sauces','Instant Food':'Instant Food',Breakfast:'Breakfast',Spreads:'Spreads',Staples:'Staples',Other:'Other'},
hi: {
 app:'प्रीसर्व', tag:'खाने की बर्बादी होने से पहले ही पहचानें', nav_dashboard:'डैशबोर्ड', nav_inventory:'इन्वेंटरी', nav_actions:'एक्शन', nav_insights:'इनसाइट्स', nav_impact:'इम्पैक्ट', nav_shops:'मेरी दुकानें', logout:'लॉगआउट',
 login:'लॉगिन', register:'खाता बनाएं', email:'ईमेल', password:'पासवर्ड (कम से कम 6)', name:'आपका नाम', shopName:'दुकान का नाम', city:'शहर', noAcc:'नए हैं? खाता बनाएं', haveAcc:'पहले से खाता है? लॉगिन करें', demo:'डेमो: demo@preserve.com / demo123',
 loading:'लोड हो रहा है...', error:'कुछ गड़बड़ हो गई', save:'सेव करें', cancel:'रद्द करें', close:'बंद करें', view:'देखें', units:'यूनिट', days:'दिन', day:'दिन {n}', none:'कोई नहीं',
 d_title:'डैशबोर्ड', d_sub:'आपकी दुकान का AI वेस्ट-रिस्क सारांश', d_msg:'{n} प्रोडक्ट के बिना बिके रहने का ज़्यादा खतरा है', d_ok:'अभी कोई प्रोडक्ट ज़्यादा जोखिम में नहीं है',
 s_products:'प्रोडक्ट', s_units:'स्टॉक (यूनिट)', s_value:'स्टॉक की कीमत', s_var:'जोखिम में कीमत', s_risky:'हाई-रिस्क प्रोडक्ट', s_active:'चालू एक्शन',
 d_dist:'रिस्क का वितरण', d_top:'सबसे ज़्यादा जोखिम वाले प्रोडक्ट (कीमत अनुसार)', d_reorder:'दोबारा मंगाने / स्टॉक खत्म अलर्ट', d_noreorder:'अभी दोबारा मंगाने की ज़रूरत नहीं',
 i_title:'इन्वेंटरी', i_add:'+ प्रोडक्ट जोड़ें', i_import:'CSV इम्पोर्ट', i_search:'प्रोडक्ट खोजें...', i_all:'सभी', i_cat:'कैटेगरी', i_price:'कीमत (₹)', i_qty:'मात्रा', i_exp:'एक्सपायरी तारीख', i_est:'रोज़ की अनुमानित बिक्री (वैकल्पिक)',
 i_stock:'स्टॉक', i_left:'एक्सपायरी में दिन', i_avg:'AI रोज़ की बिक्री', i_risk:'रिस्क', i_leftover:'बचने का अनुमान', i_sell:'खत्म होने में', i_addstock:'स्टॉक जोड़ें', i_sale:'बिक्री दर्ज करें', i_promo:'प्रमोशन चालू था', i_date:'तारीख',
 i_csvhelp:'CSV कॉलम: name,category,price,quantity,days_remaining,est_daily(वैकल्पिक)। पहली पंक्ति हेडर होगी।', i_imported:'{n} प्रोडक्ट इम्पोर्ट हुए',
 i_eval:'नए स्टॉक का AI मूल्यांकन', i_next3:'अगले 3 दिन की अनुमानित बिक्री', i_sellout:'स्टॉक लगभग {n} दिन में खत्म होगा (करीब {d})', i_selloutfar:'स्टॉक {n} दिन से ज़्यादा चलेगा', i_noleft:'एक्सपायरी से पहले कुछ बचने की उम्मीद नहीं',
 p_waste:'बर्बादी की संभावना', p_score:'रिस्क स्कोर', p_exp:'एक्सपायरी तक अनुमानित बिक्री', p_left:'बिना बिका अनुमान', p_fore:'बिक्री इतिहास और AI पूर्वानुमान', p_month:'महीने के हिसाब से पिछली बिक्री (औसत/दिन)', p_recs:'AI सुझाव',
 p_batches:'स्टॉक बैच', p_expiry:'एक्सपायरी', p_trend:'मांग का रुझान', p_basis:'पूर्वानुमान का आधार', p_ly:'पिछला साल (इसी सीज़न में)', p_lyna:'पिछले साल का डेटा अभी नहीं है', p_promo:'प्रमोशन से बढ़त', p_start:'यह एक्शन शुरू करें', p_disc:'डिस्काउंट %', p_hist:'इतिहास', p_fc:'AI पूर्वानुमान',
 TREND_UP:'बढ़ रही', TREND_DOWN:'घट रही', TREND_STABLE:'स्थिर', BASIS_HISTORY:'अपनी बिक्री का इतिहास', BASIS_ESTIMATE:'आपका अनुमान (नया प्रोडक्ट)', BASIS_CATEGORY:'कैटेगरी औसत (नया प्रोडक्ट)', BASIS_DEFAULT:'डिफ़ॉल्ट (नया प्रोडक्ट)',
 LOW:'कम', MEDIUM:'मध्यम', HIGH:'ज़्यादा', VERY_HIGH:'बहुत ज़्यादा', NONE:'स्टॉक खत्म',
 r_NORMAL:'बिक्री अच्छी है। सामान्य रूप से बेचते रहें।', r_DISCOUNT:'अभी {pct}% डिस्काउंट/प्रमोशन दें — इससे लगभग {saved} यूनिट बिकेंगी जो वरना बची रह जातीं।',
 r_BUNDLE:'उसी कैटेगरी के तेज़ बिकने वाले प्रोडक्ट के साथ बंडल ऑफर बनाएं।', r_VISIBILITY:'इसे आगे/आंखों की ऊंचाई वाली शेल्फ पर साइन के साथ रखें (पहले लगभग +{pct}% बिक्री बढ़ी)।',
 r_TRANSFER:'लगभग {units} यूनिट ज़्यादा मांग वाली दूसरी ब्रांच में भेजें।', r_REORDER:'स्टॉक लगभग {days} दिन में खत्म होगा। {by} तक लगभग {qty} यूनिट दोबारा मंगाएं।',
 r_REORDER_NOW:'स्टॉक खत्म है! तुरंत लगभग {qty} यूनिट मंगाएं।', r_SEASON_UP:'सीज़न का असर: अगले महीने मांग लगभग {pct}% बढ़ेगी — स्टॉक की योजना बनाएं।', r_SEASON_DOWN:'सीज़न का असर: अगले महीने मांग लगभग {pct}% घटेगी — ज़्यादा ऑर्डर न करें।',
 r_NEW_BASIS:'नया प्रोडक्ट: पूर्वानुमान कैटेगरी औसत या आपके अनुमान पर है। बिक्री दर्ज करने पर यह और सटीक होगा।', URGENT:'तुरंत', SOON:'जल्द',
 a_title:'एक्शन ट्रैकिंग', a_sub:'आपने क्या किया दर्ज करें और नतीजा मापें', a_type:'एक्शन', a_status:'स्थिति', a_saved:'बचाई गई यूनिट', a_complete:'पूरा करें', a_sold:'एक्शन के बाद बिकी यूनिट', a_none:'अभी कोई एक्शन नहीं। प्रोडक्ट पेज से शुरू करें।',
 DISCOUNT:'डिस्काउंट', PROMOTION:'प्रमोशन', BUNDLE:'बंडल ऑफर', VISIBILITY:'बेहतर डिस्प्ले', TRANSFER:'ट्रांसफर', ACTIVE:'चालू', COMPLETED:'पूरा',
 n_title:'इनसाइट्स: सीज़न और पिछली मांग', n_sub:'कैटेगरी के अनुसार महीने की मांग का सूचकांक (1.0 = सामान्य)। बैंगनी बार = आपकी असली बिक्री।', n_idx:'सीज़न सूचकांक', n_real:'आपकी औसत रोज़ की बिक्री', n_now:'चालू महीना',
 m_title:'इम्पैक्ट डैशबोर्ड', m_sub:'प्रीसर्व पर दर्ज एक्शन से मापा गया', m_prods:'बर्बादी से बचे प्रोडक्ट', m_kg:'बचाया गया खाना (किलो)', m_val:'वापस मिली इन्वेंटरी कीमत', m_int:'एक्शन (कुल)', m_done:'पूरे हुए', m_public:'सार्वजनिक इम्पैक्ट प्रोफ़ाइल', m_scan:'इस दुकान का फूड-वेस्ट रोकथाम इम्पैक्ट देखने के लिए स्कैन करें', m_open:'पब्लिक पेज खोलें',
 h_title:'मेरी दुकानें', h_add:'नई दुकान जोड़ें', h_cur:'चालू', h_use:'यह दुकान चुनें', h_code:'दुकान कोड', pub_badge:'फूड वेस्ट प्रिवेंशन पार्टनर', pub_kg:'किलो संभावित खाने की बर्बादी रोकी', pub_pr:'प्रोडक्ट बचाए', pub_val:'इन्वेंटरी कीमत वापस मिली', pub_act:'रोकथाम एक्शन', pub_note:'ये आंकड़े प्रीसर्व प्लेटफ़ॉर्म पर दर्ज एक्शन से अपने-आप बने हैं।',
 Biscuits:'बिस्किट',Snacks:'स्नैक्स',Cereals:'सीरियल',Dairy:'डेयरी',Beverages:'पेय पदार्थ',Sauces:'सॉस','Instant Food':'इंस्टेंट फूड',Breakfast:'नाश्ता',Spreads:'स्प्रेड',Staples:'राशन',Other:'अन्य'}
};
I.hi['Instant Food'] = 'इंस्टेंट फूड';

function t(k, p) {
  let s = (I[LANG] && I[LANG][k]) || I.en[k] || k;
  if (p) for (const x in p) s = s.split('{' + x + '}').join(p[x]);
  return s;
}
function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
  root.querySelectorAll('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  document.documentElement.lang = LANG;
}
function setLang(l) { LS.lang = l; location.reload(); }
function toggleTheme() {
  THEME = THEME === 'dark' ? 'light' : 'dark'; LS.theme = THEME;
  document.documentElement.dataset.theme = THEME;
  if (window.onTheme) window.onTheme();
  const b = document.getElementById('themeBtn'); if (b) b.textContent = THEME === 'dark' ? '☀️' : '🌙';
}
const money = n => '₹' + Math.round(n || 0).toLocaleString('en-IN');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const badge = r => `<span class="badge b-${r}">${t(r)}</span>`;
const catName = c => t(c);
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

function toast(msg, err) {
  const d = document.createElement('div'); d.className = 'toast' + (err ? ' err' : ''); d.textContent = msg;
  document.body.appendChild(d); setTimeout(() => d.remove(), 3200);
}
async function api(path, body, method) {
  const h = { 'Content-Type': 'application/json' };
  if (LS.token) h.Authorization = 'Bearer ' + LS.token;
  const r = await fetch('/api' + path, { method: method || (body ? 'POST' : 'GET'), headers: h, body: body ? JSON.stringify(body) : undefined });
  let d = null; try { d = await r.json(); } catch (e) {}
  if (r.status === 401 && !path.startsWith('/auth') && !path.startsWith('/public')) { LS.removeItem('token'); location = 'login.html'; throw new Error('login'); }
  if (!r.ok) throw new Error((d && d.message) || t('error'));
  return d;
}
function modal(html) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card">${html}</div>`;
  m.addEventListener('mousedown', e => { if (e.target === m) m.remove(); });
  document.body.appendChild(m); applyI18n(m); return m;
}
const shops = () => JSON.parse(LS.shops || '[]');
function shopId() { const s = shops(); const id = +LS.shopId; return (s.find(x => x.id === id) || s[0] || {}).id; }
function saveSession(d) { LS.token = d.token; LS.userName = d.name; LS.shops = JSON.stringify(d.shops); if (!shopId()) delete LS.shopId; }

/* page shell: top bar + navigation. Call shell('dashboard') */
function shell(active) {
  if (!LS.token) { location = 'login.html'; return false; }
  const pages = ['dashboard', 'inventory', 'exchange', 'actions', 'insights', 'impact', 'shops'];
  const sh = shops(), cur = shopId();
  const bar = document.createElement('div'); bar.className = 'top';
  bar.innerHTML = `<span class="logo">🌿 <span data-i18n="app"></span></span>
    <div class="nav">${pages.map(p => `<a href="${p}.html" class="${p === active ? 'on' : ''}" data-i18n="nav_${p}"></a>`).join('')}</div>
    <select id="shopSel" title="Shop">${sh.map(s => `<option value="${s.id}" ${s.id === cur ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
    <select id="langSel"><option value="en">English</option><option value="hi">हिन्दी</option></select>
    <button id="themeBtn" class="btn sec" onclick="toggleTheme()">${THEME === 'dark' ? '☀️' : '🌙'}</button>
    <button class="btn sec" onclick="logout()" data-i18n="logout"></button>`;
  document.body.prepend(bar);
  document.getElementById('langSel').value = LANG;
  document.getElementById('langSel').onchange = e => setLang(e.target.value);
  document.getElementById('shopSel').onchange = e => { LS.shopId = e.target.value; location.reload(); };
  applyI18n();
  return true;
}
/* login / register pages have only the two toggles */
function miniBar() {
  const b = document.createElement('div'); b.className = 'top';
  b.innerHTML = `<span class="logo">🌿 <span data-i18n="app"></span></span><select id="langSel"><option value="en">English</option><option value="hi">हिन्दी</option></select><button id="themeBtn" class="btn sec" onclick="toggleTheme()">${THEME === 'dark' ? '☀️' : '🌙'}</button>`;
  document.body.prepend(b);
  document.getElementById('langSel').value = LANG; document.getElementById('langSel').onchange = e => setLang(e.target.value);
  applyI18n();
}
async function logout() { try { await api('/logout', {}); } catch (e) {} ['token', 'shops', 'shopId', 'userName'].forEach(k => LS.removeItem(k)); location = 'login.html'; }

/* translate AI recommendation objects; o={pid,bid} adds "Apply" buttons */
function recsHtml(recs, o) {
  return recs.map(r => {
    const p = Object.assign({}, r.params);
    const key = 'r_' + r.code + (r.code === 'NORMAL' && p.margin < 0 ? '0' : '');
    const warn = ['REORDER', 'REORDER_NOW', 'NO_REORDER', 'EXCHANGE', 'DISCOUNT'].includes(r.code) ? ' warn' : '';
    const ic = { NORMAL: '✅', DISCOUNT: '🏷️', STAGED: '🪜', BUNDLE: '🎁', VISIBILITY: '👀', COUNTER: '🛒', EXCHANGE: '🤝', FEFO: '📦', REORDER: '📦', REORDER_NOW: '🚨', NO_REORDER: '⛔', SEASON_UP: '📈', SEASON_DOWN: '📉', TREND_UP: '📈', TREND_DOWN: '📉', WEEKEND_UP: '🗓️', NEW_BASIS: 'ℹ️' }[r.code] || '•';
    const pr = p.priority ? ` <span class="badge b-${p.priority === 'URGENT' ? 'VERY_HIGH' : 'HIGH'}">${t(p.priority)}</span>` : '';
    let btn = '';
    if (o && ['DISCOUNT', 'STAGED', 'BUNDLE', 'VISIBILITY', 'COUNTER', 'EXCHANGE'].includes(r.code))
      btn = ` <button class="btn sm" onclick="applyRec(${o.pid},${o.bid || 0},'${r.code}',${p.pct || p.p1 || 0})">${t(r.code === 'EXCHANGE' ? 'exl' : 'apply')}</button>`;
    return `<div class="rec${warn}"><span>${ic}</span><span>${esc(t(key, p))}${pr}${btn}</span></div>`;
  }).join('');
}
async function applyRec(pid, bid, code, pct) {
  if (code === 'EXCHANGE') { location = 'exchange.html?list=1&product=' + pid + '&batch=' + bid; return; }
  const type = { DISCOUNT: 'DISCOUNT', STAGED: 'DISCOUNT', BUNDLE: 'BUNDLE', VISIBILITY: 'VISIBILITY', COUNTER: 'VISIBILITY' }[code];
  try { await api('/interventions', { productId: pid, batchId: bid, type, discountPct: pct, source: 'AI' }); toast(t('applied')); if (window.onApplied) window.onApplied(); } catch (e) { toast(e.message, 1); }
}
/* one stock lot (batch) with its own expiry, risk and suggestions */
function batchCard(b, a, focus, idx) {
  const so = b.sellOutDay > 0 ? t('lot_sellout', { n: b.sellOutDay, d: b.sellOutDate }) : t('lot_nosell');
  const st = b.startDay > 1 ? t('lot_start', { n: b.startDay }) : t('lot_now');
  return `<div class="card batch${focus ? ' focus' : ''}" style="margin-bottom:12px">
   <div class="row" style="margin-bottom:8px"><b>${t('lot')} ${idx + 1} · ${t('lot_added')} ${b.addedOn || '-'}</b>${focus ? ` <span class="badge b-LOW">${t('lot_new')}</span>` : ''}<span class="sp"></span>${badge(b.risk)}</div>
   <div class="grid g4 mini">
     <div class="stat"><b>${b.remaining}</b><span>${t('i_qty')}</span></div>
     <div class="stat"><b>${b.expiry}</b><span>${t('p_expiry')} · ${b.daysLeft} ${t('days')}</span></div>
     <div class="stat"><b>${b.expectedSold}</b><span>${t('p_exp')}</span></div>
     <div class="stat"><b>${b.leftover}</b><span>${t('p_left')} · ${t('lot_chance',{p:b.wasteProb})}</span></div></div>
   <div class="mut" style="font-size:13px">${t('lot_sellpct',{p:100-(b.leftoverPct||0)})}</div><div class="bar ${{LOW:'',MEDIUM:'y',HIGH:'o',VERY_HIGH:'r'}[b.risk]||''}"><i style="width:${100-(b.leftoverPct||0)}%"></i></div>
   <p>${st} ${so}</p>
   <p class="mut">${t('i_next3')} (${t('lot')} ${idx + 1}): ${b.next3.join(' · ')}</p>
   ${recsHtml(b.recs, { pid: a.id, bid: b.id })}</div>`;
}
/* "My own plan" suggestion box: the owner can choose a different action than the AI */
function ownPlanHtml(a, selBid) {
  const types = TYPE_LIST;
  return `<div class="card"><h2>${t('own_title')}</h2><p class="mut">${t('own_help')}</p>
   <div class="f2"><div><label>${t('own_lot')}</label><select id="ow_b"><option value="0">${t('own_all')}</option>${a.batches.map((b, i) => `<option value="${b.id}" ${b.id === selBid ? 'selected' : ''}>${t('lot')} ${i + 1} — ${b.remaining} ${t('units')}, ${b.expiry}</option>`).join('')}</select></div>
   <div><label>${t('a_type')}</label><select id="ow_t">${types.map(x => `<option value="${x}">${TYPE_ICON[x]} ${t(x)}</option>`).join('')}</select></div>
   <div><label>${t('p_disc')}</label><input id="ow_d" type="number" min="0" max="90" value="0"></div></div>
   <label>${t('own_note')}</label><textarea id="ow_n" rows="3" style="width:100%" placeholder="${esc(t('own_ph'))}"></textarea><br><br>
   <button class="btn" onclick="saveOwn(${a.id})">${t('own_save')}</button></div>`;
}
async function saveOwn(pid) {
  try {
    const note = ow_n.value.trim();
    if (ow_t.value === 'OTHER' && !note) throw new Error(t('own_need'));
    await api('/interventions', { productId: pid, batchId: +ow_b.value, type: ow_t.value, discountPct: ow_d.value, note, source: 'OWN' });
    toast(t('applied')); ow_n.value = '';
  } catch (e) { toast(e.message, 1); }
}
const explain = (k, p) => `<div class="explain"><span>💡</span><div>${esc(t(k, p)).replace(/\n/g, '<br>')}</div></div>`;
/* AI evaluation of a stock lot (shown after adding stock and in the suggestions window) */
function evalHtml(a, focus) {
  const lots = a.batches.map((b, i) => ({ b, i }));
  const f = lots.find(x => x.b.id === focus) || lots[lots.length - 1];
  const others = lots.filter(x => x !== f);
  return `<h2>${esc(a.name)} ${badge(a.risk)}</h2>
   <p class="mut">${t('i_next3')} (${t('p_all')}): ${a.next3.map((v, i) => t('day', { n: i + 1 }) + ' = <b>' + v + '</b>').join(' · ')}</p>
   ${f ? batchCard(f.b, a, a.batches.length > 1 && f.b.id === focus, f.i) : ''}
   ${others.length ? `<h3>${t('lot_older')}</h3><div class="wrap"><table><tr><th>${t('lot')}</th><th>${t('i_qty')}</th><th>${t('p_expiry')}</th><th>${t('p_left')}</th><th>${t('i_risk')}</th></tr>${others.map(x => `<tr><td>${x.i + 1} · ${x.b.addedOn || ''}</td><td>${x.b.remaining}</td><td>${x.b.expiry} (${x.b.daysLeft} ${t('days')})</td><td>${x.b.leftover}</td><td>${badge(x.b.risk)}</td></tr>`).join('')}</table></div>` : ''}
   ${a.recs.length ? `<h3>${t('p_recs')}</h3>` + recsHtml(a.recs) : ''}`;
}
const CATS = ['Biscuits', 'Snacks', 'Cereals', 'Dairy', 'Beverages', 'Sauces', 'Instant Food', 'Breakfast', 'Spreads', 'Staples', 'Other'];

/* ---- v2 additions: lots, own plan, exchange, explanations, insights ---- */
Object.assign(I.en, {
 nav_exchange:'Shop Exchange', apply:'Apply this', applied:'Saved ✓', exl:'List on Exchange', sugg:'Suggestions', p_all:'whole product', OTHER:'Other (my own idea)', EXCHANGE:'Shop Exchange', TRANSFER:'Transfer to another shop',
 lot:'Lot', lot_added:'added on', lot_new:'NEW LOT', lot_older:'Older stock lots', lot_sellout:'Expected to finish around day {n} ({d}).', lot_nosell:'It will NOT finish before its expiry date at the current sales speed.',
 lot_start:'Older stock sells first, so this lot starts selling around day {n}.', lot_now:'This lot is being sold from today.',
 own_title:'Your own plan (suggestion box)', own_help:'Not happy with the AI suggestion? Choose your own action, write a note and save it. It is tracked in Actions like any other action.',
 own_lot:'Apply to lot', own_all:'All lots', own_note:'Your idea / note', own_ph:'Example: Put 2 packets together at ₹99 near the counter', own_save:'Save my plan', own_need:'Please write your idea in the note box',
 r_DISCOUNT:'Give a {pct}% discount (new price ₹{newPrice}). Expected to sell about {saved} extra units. Without action, stock worth about ₹{loss} may go to waste.',
 r_STAGED:'Staged plan: start with {p1}% off now, raise to {p2}% from day {d2}, and {p3}% from day {d3} (last days).',
 r_BUNDLE:'Bundle offer: sell it together with "{with}" (a fast-selling item) as a combo.',
 r_COUNTER:'Only a few days are left: keep it near the billing counter and tell every customer about it.',
 r_EXCHANGE:'Sell about {units} units to a nearby shop through the Shop Exchange at around ₹{price} per unit, before it expires.',
 r_NORMAL:'This lot should finish about {margin} days before expiry. Continue normal selling.', r_NORMAL0:'This lot looks safe. Continue normal selling.',
 r_FEFO:'Keep the older lot in front. This lot will start selling around day {day}.',
 r_NO_REORDER:'Do NOT reorder now: you already have more stock than you can sell before expiry.',
 r_TREND_UP:'Sales are rising (about +{pct}%). Check stock regularly so you do not run out.', r_TREND_DOWN:'Sales are slowing (about -{pct}%). Avoid ordering extra stock.',
 r_WEEKEND_UP:'Weekend sales are about {pct}% higher than other days. Keep enough stock ready by Friday.',
 ex_dist:'How to read this: every slice is a group of your products. Green means safe, yellow means keep an eye, orange and red mean a lot of stock may remain unsold before it expires.\nA bigger orange or red slice means you should act sooner (discount, bundle or exchange).',
 ex_fore:'How to read this: the blue line is what you really sold each day (last 30 days). The green dotted line is what the AI expects in the next 3 weeks.\nRecently you sell about {recent} per day and the AI expects about {next} per day. {trend}',
 ex_fore_up:'So sales are expected to go up.', ex_fore_down:'So sales are expected to slow down.', ex_fore_same:'So sales should stay about the same.',
 ex_month:'How to read this: each bar is one month and its height is the average packets sold per day. A taller bar means that month sold more. Compare months to see when this product is in demand.',
 p_lots:'Stock lots (each lot has its own expiry date)', p_perday:'per day', p_my:'My own plan',
 a_src:'Source', src_AI:'AI suggestion', src_OWN:'My own plan', a_lot:'Lot expiry', a_note:'Note',
 n_season:'Seasonal demand by month', n_how:'How to read this graph',
 n_ex_season:'The green line shows how much people buy in each month compared to a normal month. 1.0 means normal. Above 1.0 means more people buy (stock more). Below 1.0 means fewer buy (stock less). Purple bars (if shown) are your own real sales.',
 n_pts:'Key points', n_peak:'Busiest months: {m}. Demand goes up to {x} times normal.', n_low:'Slowest months: {m}.', n_cur:'This month ({m}) demand is {x} times normal; next month it is {y} times normal.',
 n_tip_up:'Next month demand rises, so order a little extra now.', n_tip_down:'Next month demand falls, so avoid ordering extra.', n_tip_same:'Next month demand is about the same, so keep your usual ordering.',
 n_week_t:'Which day of the week sells the most', n_week_ex:'Each bar is a day of the week. A taller bar means more sales on that day. Keep more stock and staff ready on tall-bar days.', n_week_best:'Your best day is {b} and the slowest day is {w}.',
 n_cat_t:'What sells the most (last 30 days)', n_cat_ex:'Each slice shows how much of your total sales comes from that category. Big slices are your main business, so never let those run out.', n_cat_top:'{c} is {p}% of your sales.',
 n_risk_t:'Where your money is at risk (₹ by category)', n_risk_ex:'Each bar shows the value of stock that may stay unsold in that category. The taller the bar, the more money you could lose. Start your discounts from the tallest bar.', n_risk_top:'{c} has the most money at risk: {v}.', n_risk_none:'No stock is at risk right now.',
 n_fast_t:'Fast-selling products', n_fast_ex:'These sell the most per day. Keep them always in stock and use them as partners for bundle offers.', n_slow_t:'Slow movers (stock lasts longest)', n_slow_ex:'Stock will take many days to finish for these. Do not reorder them, and think about a promotion.',
 n_cover:'Stock lasts (days)', n_promo_t:'Does a promotion help?', n_promo_txt:'On promotion days you sold {a} units per day, against {b} on normal days. That is {x}% more.', n_promo_none:'Not enough promotion data yet. Mark "Promotion active" when you record sales.',
 n_eff_t:'What worked in the past', n_eff_txt:'{t}: sales were {u}% above normal ({n} times).', n_eff_none:'No completed actions yet. Complete an action in the Actions page to learn what works.',
 n_cov_t:'Data used by the AI', n_cov_txt:'The AI learned from {days} days of sales ({d1} to {d2}).', n_cov_ly:'Last-year comparison starts automatically once the shop has data for a full year. Until then the AI uses typical seasonal patterns.',
 ex_title:'Shop Exchange', ex_sub:'Sell surplus stock to nearby shops before it expires, or ask nearby shops for stock you need.', ex_offers:'Offers near me', ex_requests:'Requests near me', ex_mine:'My posts', ex_replies:'My replies',
 ex_list:'+ List surplus stock', ex_req:'+ Request stock', ex_radius:'Distance', ex_km:'km', ex_near_SAME_PIN:'Same pincode', ex_near_SAME_CITY:'Same city', ex_near_OTHER:'Nearby',
 ex_qty:'Quantity available', ex_price:'Price per unit (₹)', ex_mrp:'Normal price (₹)', ex_off:'off', ex_exp:'Expiry date', ex_by:'Needed by', ex_call:'Call', ex_wa:'WhatsApp', ex_want:'I want this', ex_supply:'I can supply',
 ex_msg:'Message (optional)', ex_send:'Send reply', ex_none:'No posts near you yet.', ex_profile:'Add your phone number and location in My Shops, so nearby shops can find and call you.', ex_left:'days left',
 ex_accept:'Accept', ex_reject:'Reject', ex_complete:'Hand-over done', ex_close:'Close post', ex_pname:'Product name', ex_note:'Note (optional)', ex_from:'From', ex_to:'Post by', ex_contact:'Contact', ex_waiting:'Waiting for the other shop to complete the hand-over',
 ex_safety:'Safety: only list stock that is still before its expiry date and in sealed, good condition. Never sell or give expired food.', ex_how:'How it works: 1) post your offer or request, 2) nearby shops reply, 3) you accept one reply and call that shop on the number shown, 4) the shop that gives the stock taps "Hand-over done" and the stock moves between inventories.',
 ex_done:'Done ✓', ex_already:'Replied', ex_replies_got:'Replies received', ex_nobody:'No replies yet', ex_from_prod:'From my inventory', ex_manual:'Type manually', ex_kind_OFFER:'Offer', ex_kind_REQUEST:'Request',
 OPEN:'Open', CLOSED:'Closed', PENDING:'Waiting', ACCEPTED:'Accepted', REJECTED:'Rejected', ex_qtyq:'Quantity',
 sh_phone:'Phone number', sh_area:'Area / locality', sh_pin:'Pincode', sh_loc:'Use my current location', sh_loc_ok:'Location captured. Press Save.', sh_loc_bad:'Could not get your location', sh_edit:'Edit shop profile', sh_help:'Phone and location are shown to nearby shops in the Shop Exchange.', sh_saved:'Saved ✓', sh_latlng:'Location', i_lots:'Lots', i_lotrow:'added on', i_never:'Not before expiry', lot_chance:'{p}% chance', i_sellsout:'Finishes in', ex_new:'Add new lot'
});
Object.assign(I.hi, {
 nav_exchange:'शॉप एक्सचेंज', apply:'यह लागू करें', applied:'सेव हो गया ✓', exl:'एक्सचेंज पर डालें', sugg:'सुझाव', p_all:'पूरा प्रोडक्ट', OTHER:'अन्य (मेरा अपना आइडिया)', EXCHANGE:'शॉप एक्सचेंज', TRANSFER:'दूसरी दुकान को भेजें',
 lot:'लॉट', lot_added:'जोड़ा गया', lot_new:'नया लॉट', lot_older:'पुराने स्टॉक लॉट', lot_sellout:'लगभग दिन {n} ({d}) तक खत्म होने की उम्मीद।', lot_nosell:'मौजूदा बिक्री की रफ़्तार से यह एक्सपायरी से पहले खत्म नहीं होगा।',
 lot_start:'पुराना स्टॉक पहले बिकता है, इसलिए यह लॉट लगभग दिन {n} से बिकना शुरू होगा।', lot_now:'यह लॉट आज से बिक रहा है।',
 own_title:'आपका अपना प्लान (सुझाव बॉक्स)', own_help:'AI का सुझाव पसंद नहीं? अपना एक्शन चुनें, नोट लिखें और सेव करें। यह एक्शन पेज में बाकी एक्शन की तरह ट्रैक होगा।',
 own_lot:'किस लॉट पर लागू करें', own_all:'सभी लॉट', own_note:'आपका आइडिया / नोट', own_ph:'उदाहरण: काउंटर के पास 2 पैकेट ₹99 में एक साथ रखें', own_save:'मेरा प्लान सेव करें', own_need:'कृपया नोट बॉक्स में अपना आइडिया लिखें',
 r_DISCOUNT:'{pct}% डिस्काउंट दें (नई कीमत ₹{newPrice})। लगभग {saved} यूनिट ज़्यादा बिकेंगी। कुछ न करने पर करीब ₹{loss} का माल बर्बाद हो सकता है।',
 r_STAGED:'चरणों में डिस्काउंट: अभी {p1}% से शुरू करें, दिन {d2} से {p2}% और दिन {d3} (आखिरी दिनों) से {p3}% करें।',
 r_BUNDLE:'बंडल ऑफर: इसे "{with}" (तेज़ बिकने वाला आइटम) के साथ कॉम्बो में बेचें।',
 r_COUNTER:'कुछ ही दिन बचे हैं: इसे बिलिंग काउंटर के पास रखें और हर ग्राहक को बताएं।',
 r_EXCHANGE:'लगभग {units} यूनिट शॉप एक्सचेंज के ज़रिए पास की दुकान को करीब ₹{price} प्रति यूनिट में एक्सपायरी से पहले बेचें।',
 r_NORMAL:'यह लॉट एक्सपायरी से लगभग {margin} दिन पहले खत्म हो जाएगा। सामान्य रूप से बेचते रहें।', r_NORMAL0:'यह लॉट सुरक्षित है। सामान्य रूप से बेचते रहें।',
 r_FEFO:'पुराना लॉट आगे रखें। यह लॉट लगभग दिन {day} से बिकना शुरू होगा।',
 r_NO_REORDER:'अभी दोबारा ऑर्डर न करें: एक्सपायरी से पहले जितना बिक सकता है, उससे ज़्यादा स्टॉक पहले से है।',
 r_TREND_UP:'बिक्री बढ़ रही है (लगभग +{pct}%)। स्टॉक पर नज़र रखें ताकि खत्म न हो।', r_TREND_DOWN:'बिक्री धीमी हो रही है (लगभग -{pct}%)। ज़्यादा स्टॉक न मंगाएं।',
 r_WEEKEND_UP:'वीकेंड पर बिक्री बाकी दिनों से लगभग {pct}% ज़्यादा रहती है। शुक्रवार तक पर्याप्त स्टॉक रखें।',
 ex_dist:'कैसे पढ़ें: हर टुकड़ा आपके प्रोडक्ट्स का एक समूह है। हरा मतलब सुरक्षित, पीला मतलब नज़र रखें, नारंगी और लाल मतलब एक्सपायरी से पहले काफ़ी स्टॉक बच सकता है।\nनारंगी या लाल टुकड़ा बड़ा हो तो जल्दी एक्शन लें (डिस्काउंट, बंडल या एक्सचेंज)।',
 ex_fore:'कैसे पढ़ें: नीली लाइन वो है जो आपने रोज़ असल में बेचा (पिछले 30 दिन)। हरी बिंदु वाली लाइन अगले 3 हफ़्ते के लिए AI का अनुमान है।\nहाल में आप रोज़ लगभग {recent} बेचते हैं और AI रोज़ लगभग {next} की उम्मीद करता है। {trend}',
 ex_fore_up:'यानी बिक्री बढ़ने की उम्मीद है।', ex_fore_down:'यानी बिक्री धीमी होने की उम्मीद है।', ex_fore_same:'यानी बिक्री लगभग इतनी ही रहेगी।',
 ex_month:'कैसे पढ़ें: हर बार एक महीना है और उसकी ऊंचाई रोज़ की औसत बिक्री (पैकेट) है। ऊंचा बार मतलब उस महीने ज़्यादा बिका। महीनों की तुलना करके देखें कि कब मांग रहती है।',
 p_lots:'स्टॉक लॉट (हर लॉट की अपनी एक्सपायरी)', p_perday:'प्रति दिन', p_my:'मेरा अपना प्लान',
 a_src:'स्रोत', src_AI:'AI सुझाव', src_OWN:'मेरा अपना प्लान', a_lot:'लॉट की एक्सपायरी', a_note:'नोट',
 n_season:'महीने के हिसाब से सीज़न की मांग', n_how:'यह ग्राफ़ कैसे पढ़ें',
 n_ex_season:'हरी लाइन बताती है कि सामान्य महीने के मुकाबले हर महीने लोग कितना खरीदते हैं। 1.0 मतलब सामान्य। 1.0 से ऊपर मतलब ज़्यादा खरीदारी (ज़्यादा स्टॉक रखें)। 1.0 से नीचे मतलब कम खरीदारी (कम स्टॉक रखें)। बैंगनी बार (अगर दिखें) आपकी असली बिक्री हैं।',
 n_pts:'ज़रूरी बातें', n_peak:'सबसे ज़्यादा मांग वाले महीने: {m}। मांग सामान्य से {x} गुना तक जाती है।', n_low:'सबसे कम मांग वाले महीने: {m}।', n_cur:'इस महीने ({m}) मांग सामान्य की {x} गुना है; अगले महीने {y} गुना होगी।',
 n_tip_up:'अगले महीने मांग बढ़ेगी, इसलिए अभी थोड़ा ज़्यादा ऑर्डर करें।', n_tip_down:'अगले महीने मांग घटेगी, इसलिए ज़्यादा ऑर्डर न करें।', n_tip_same:'अगले महीने मांग लगभग इतनी ही रहेगी, अपना सामान्य ऑर्डर रखें।',
 n_week_t:'हफ़्ते के किस दिन सबसे ज़्यादा बिक्री होती है', n_week_ex:'हर बार हफ़्ते का एक दिन है। ऊंचा बार मतलब उस दिन ज़्यादा बिक्री। ऊंचे बार वाले दिनों में ज़्यादा स्टॉक और स्टाफ़ तैयार रखें।', n_week_best:'आपका सबसे अच्छा दिन {b} है और सबसे धीमा दिन {w}।',
 n_cat_t:'सबसे ज़्यादा क्या बिकता है (पिछले 30 दिन)', n_cat_ex:'हर टुकड़ा दिखाता है कि आपकी कुल बिक्री का कितना हिस्सा उस कैटेगरी से आता है। बड़े टुकड़े आपका मुख्य कारोबार हैं, इन्हें कभी खत्म न होने दें।', n_cat_top:'{c} आपकी बिक्री का {p}% है।',
 n_risk_t:'आपका पैसा कहाँ जोखिम में है (कैटेगरी के अनुसार ₹)', n_risk_ex:'हर बार दिखाता है कि उस कैटेगरी का कितने कीमत का स्टॉक बिना बिके रह सकता है। बार जितना ऊंचा, उतना ज़्यादा नुकसान हो सकता है। डिस्काउंट सबसे ऊंचे बार से शुरू करें।', n_risk_top:'{c} में सबसे ज़्यादा पैसा जोखिम में है: {v}।', n_risk_none:'अभी कोई स्टॉक जोखिम में नहीं है।',
 n_fast_t:'तेज़ बिकने वाले प्रोडक्ट', n_fast_ex:'ये रोज़ सबसे ज़्यादा बिकते हैं। इन्हें हमेशा स्टॉक में रखें और बंडल ऑफर में साथी बनाएं।', n_slow_t:'धीमे बिकने वाले (स्टॉक सबसे ज़्यादा दिन चलेगा)', n_slow_ex:'इनका स्टॉक खत्म होने में कई दिन लगेंगे। इन्हें दोबारा न मंगाएं और प्रमोशन के बारे में सोचें।',
 n_cover:'स्टॉक कितने दिन चलेगा', n_promo_t:'क्या प्रमोशन से फ़ायदा होता है?', n_promo_txt:'प्रमोशन वाले दिनों में आपने रोज़ {a} यूनिट बेचीं, जबकि सामान्य दिनों में {b}। यानी {x}% ज़्यादा।', n_promo_none:'प्रमोशन का डेटा अभी कम है। बिक्री दर्ज करते समय "प्रमोशन चालू था" चुनें।',
 n_eff_t:'पहले क्या काम किया', n_eff_txt:'{t}: बिक्री सामान्य से {u}% ज़्यादा रही ({n} बार)।', n_eff_none:'अभी कोई एक्शन पूरा नहीं हुआ। क्या काम करता है जानने के लिए एक्शन पेज पर एक्शन पूरा करें।',
 n_cov_t:'AI ने कौन सा डेटा इस्तेमाल किया', n_cov_txt:'AI ने {days} दिन की बिक्री से सीखा ({d1} से {d2})।', n_cov_ly:'जब दुकान के पास पूरे एक साल का डेटा होगा, पिछले साल से तुलना अपने-आप शुरू हो जाएगी। तब तक AI सामान्य सीज़न पैटर्न इस्तेमाल करता है।',
 ex_title:'शॉप एक्सचेंज', ex_sub:'अतिरिक्त स्टॉक एक्सपायरी से पहले पास की दुकानों को बेचें, या ज़रूरत का स्टॉक पास की दुकानों से माँगें।', ex_offers:'मेरे पास के ऑफर', ex_requests:'मेरे पास की माँगें', ex_mine:'मेरी पोस्ट', ex_replies:'मेरे जवाब',
 ex_list:'+ अतिरिक्त स्टॉक डालें', ex_req:'+ स्टॉक माँगें', ex_radius:'दूरी', ex_km:'किमी', ex_near_SAME_PIN:'वही पिनकोड', ex_near_SAME_CITY:'वही शहर', ex_near_OTHER:'पास में',
 ex_qty:'उपलब्ध मात्रा', ex_price:'प्रति यूनिट कीमत (₹)', ex_mrp:'सामान्य कीमत (₹)', ex_off:'छूट', ex_exp:'एक्सपायरी तारीख', ex_by:'कब तक चाहिए', ex_call:'कॉल', ex_wa:'व्हाट्सऐप', ex_want:'मुझे चाहिए', ex_supply:'मैं दे सकता हूँ',
 ex_msg:'संदेश (वैकल्पिक)', ex_send:'जवाब भेजें', ex_none:'अभी आपके पास कोई पोस्ट नहीं है।', ex_profile:'My Shops में अपना फ़ोन नंबर और लोकेशन डालें, ताकि पास की दुकानें आपको ढूंढ और कॉल कर सकें।', ex_left:'दिन बाकी',
 ex_accept:'मंज़ूर करें', ex_reject:'मना करें', ex_complete:'सामान दे दिया', ex_close:'पोस्ट बंद करें', ex_pname:'प्रोडक्ट का नाम', ex_note:'नोट (वैकल्पिक)', ex_from:'किससे', ex_to:'पोस्ट करने वाला', ex_contact:'संपर्क', ex_waiting:'दूसरी दुकान के सामान देने का इंतज़ार',
 ex_safety:'सुरक्षा: सिर्फ़ वही स्टॉक डालें जो एक्सपायरी से पहले का और सीलबंद, अच्छी हालत में हो। एक्सपायर्ड खाना कभी न बेचें या दें।', ex_how:'कैसे काम करता है: 1) अपना ऑफर या माँग डालें, 2) पास की दुकानें जवाब देती हैं, 3) आप एक जवाब मंज़ूर करके दिखाए गए नंबर पर उस दुकान को कॉल करें, 4) स्टॉक देने वाली दुकान "सामान दे दिया" दबाती है और स्टॉक दोनों इन्वेंटरी में बदल जाता है।',
 ex_done:'पूरा ✓', ex_already:'जवाब दे दिया', ex_replies_got:'मिले जवाब', ex_nobody:'अभी कोई जवाब नहीं', ex_from_prod:'मेरी इन्वेंटरी से', ex_manual:'खुद लिखें', ex_kind_OFFER:'ऑफर', ex_kind_REQUEST:'माँग',
 OPEN:'खुला', CLOSED:'बंद', PENDING:'इंतज़ार में', ACCEPTED:'मंज़ूर', REJECTED:'मना किया', ex_qtyq:'मात्रा',
 sh_phone:'फ़ोन नंबर', sh_area:'इलाका / मोहल्ला', sh_pin:'पिनकोड', sh_loc:'मेरी अभी की लोकेशन लें', sh_loc_ok:'लोकेशन मिल गई। सेव दबाएं।', sh_loc_bad:'आपकी लोकेशन नहीं मिल पाई', sh_edit:'दुकान की प्रोफ़ाइल बदलें', sh_help:'शॉप एक्सचेंज में फ़ोन और लोकेशन पास की दुकानों को दिखती है।', sh_saved:'सेव हो गया ✓', sh_latlng:'लोकेशन', i_lots:'लॉट', i_lotrow:'जोड़ा गया', i_never:'एक्सपायरी से पहले नहीं', lot_chance:'{p}% संभावना', i_sellsout:'खत्म होगा', ex_new:'नया लॉट जोड़ें'
});

/* ================= v3: dynamic UI + "what this graph shows" ================= */
const r1 = x => Math.round(x * 10) / 10;
const B = x => '\u0001' + x + '\u0002';                       // bold marker used inside story points
const avgOf = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
/* plain-language description of a graph: points = [icon, text] or text. Numbers wrapped in B() become bold. */
function story(points, titleKey) {
  const li = points.filter(Boolean).map(p => { const [ic, tx] = Array.isArray(p) ? p : ['•', p];
    return `<li><span>${ic}</span><span>${esc(tx).replace(/\u0001/g, '<b>').replace(/\u0002/g, '</b>')}</span></li>`; }).join('');
  return `<div class="story"><h4>📊 ${t(titleKey || 'g_title')}</h4><ul>${li}</ul></div>`;
}
const num0 = v => Number(v).toLocaleString('en-IN');
/* animated numbers: any element with data-n counts up from 0 */
function countUp(root = document) {
  root.querySelectorAll('[data-n]').forEach(el => {
    const to = +el.dataset.n, pre = el.dataset.pre || '', suf = el.dataset.suf || '', dec = +el.dataset.dec || 0, t0 = performance.now(), dur = 900;
    const f = n => pre + (dec ? n.toFixed(dec) : Math.round(n).toLocaleString('en-IN')) + suf;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !isFinite(to)) { el.textContent = f(to); return; }
    (function step(now) { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = f(to * e); if (p < 1) requestAnimationFrame(step); })(t0);
  });
}
function statCard(k, v, o = {}) {
  const val = typeof v === 'number' ? `<b data-n="${v}" data-pre="${o.pre || ''}" data-suf="${o.suf || ''}" data-dec="${o.dec || 0}">0</b>` : `<b>${esc(v)}</b>`;
  return `<div class="card stat" style="--sc:${o.color || 'var(--pri)'}"><span class="ic">${o.icon || ''}</span>${val}<span data-i18n="${k}"></span></div>`;
}
const skeleton = n => Array.from({ length: n }, () => '<div class="skel"></div>').join('');
const TYPE_ICON = { DISCOUNT: '🏷️', PROMOTION: '📣', BUNDLE: '🎁', VISIBILITY: '👀', TRANSFER: '🚚', EXCHANGE: '🤝', FLASH: '⚡', BOGO: '🛍️', RETURN: '↩️', OTHER: '💡' };
const TYPE_LIST = ['DISCOUNT', 'PROMOTION', 'FLASH', 'BOGO', 'BUNDLE', 'VISIBILITY', 'TRANSFER', 'RETURN', 'OTHER'];
/* one-click "best action" for a product: the first applicable AI recommendation */
const APPLY = ['DISCOUNT', 'STAGED', 'BUNDLE', 'VISIBILITY', 'COUNTER'];
const bestRec = a => (a.recs || []).find(r => APPLY.includes(r.code));

Object.assign(I.en, {
 g_title:'What this graph shows', lot_sellpct:'Expected to sell {p}% of this lot before expiry', FLASH:'Flash sale (limited hours)', BOGO:'Buy 1 Get 1 / combo', RETURN:'Return to supplier', CANCELLED:'Cancelled',
 /* dashboard */
 dh_hello:'Hello, {n}! 👋', dh_hello2:'Here is how your shop stands today', dh_score:'Safe stock', dh_score_sub:'{p}% of your products are on track to sell before expiry.',
 dh_filter:'Show', dh_all:'All', dh_none:'No product in this group.', dh_best:'Do this', dh_view:'Details', dh_click:'Tip: tap a slice of the chart to filter the table.',
 dg_split:'Out of {n} products: {low} are safe, {med} need watching, {hi} are high risk and {vh} are very high risk.', dg_out:'{n} products are out of stock right now.',
 dg_money:'Stock worth {v} (about {p}% of your total stock value of {t}) may stay unsold before it expires.', dg_top:'Biggest worry: {name} — about {left} units may be left over, worth {v}.',
 dg_safe:'Good news: every product is expected to sell before its expiry date.', dg_act:'{n} products need action now (high or very high risk).', dg_reorder:'{n} products will run out soon and need a reorder.',
 /* product graphs */
 pf_total:'In the last {d} days you sold {tot} units — about {avg} per day.', pf_peak:'Best day: {bd} with {bu} units. Slowest day: {wd} with {wu} units.',
 pf_up:'The last 7 days average {a} per day, which is {p}% higher than the 7 days before.', pf_down:'The last 7 days average {a} per day, which is {p}% lower than the 7 days before.', pf_same:'The last 7 days average {a} per day, about the same as the 7 days before.',
 pf_fc:'The AI expects about {n} units per day next week, and about {tot} units in the next 3 weeks.', pf_cover:'At this speed your {s} units in stock will last about {d} days.', pf_cover_long:'At this speed your {s} units in stock will last more than 3 weeks.',
 pf_noh:'There is not enough sales history yet. Record daily sales to see the real pattern.',
 pm_best:'Best month: {m} (about {v} per day). Slowest month: {w} (about {x} per day).', pm_gap:'The best month sells {x} times more than the slowest month.',
 pm_now:'This month ({m}) sells about {v} per day, {p}% {dir} your average month.', pm_above:'above', pm_below:'below', pm_one:'Only one month of data so far — more months will show the seasonal pattern.',
 /* insights */
 n_swing:'From the slowest to the busiest month, demand changes by about {x}%.', n_real_txt:'In your real sales, {m} was the strongest month ({x} times your average).',
 n_week_gap:'{b} sells {p}% more than {w}.', n_week_end:'Weekends average {a} units per sale-day against {b} on weekdays ({p}% {dir}).', n_hi:'higher', n_lo:'lower',
 n_cat_top3:'The top 3 categories ({c}) make {p}% of your sales.', n_cat_low:'{c} sells the least ({p}% of sales).',
 n_risk_total:'Across all categories {v} of stock may stay unsold; {c} alone is {p}% of that.', n_risk_next:'Next in line: {l}.',
 n_fast_txt:'{n} is your fastest seller: {d} units per day, with {s} in stock (about {c} days of stock).', n_fast_low:'{n} sells fast but only about {c} days of stock are left. Reorder soon.',
 n_slow_txt:'{n} will take the longest to finish: {s} units in stock is about {c} days of sales.', n_slow_act:'{n} has {r} risk of waste. Think of a discount or bundle.',
 k_peak:'Peak month', k_day:'Best day', k_cat:'Top category', k_risk:'Most money at risk',
 /* actions */
 a_hero:'Actions at a glance', a_total:'All actions', a_run:'Running now', a_done_n:'Completed', a_canc:'Cancelled', a_units:'Units saved', a_value:'Value recovered',
 a_f_all:'All', a_f_active:'Running', a_f_done:'Completed', a_f_canc:'Cancelled', a_f_ai:'AI suggested', a_f_own:'My own', a_search:'Search product...', a_new:'+ Start new action', a_export:'Export CSV',
 a_sug_title:'AI recommends these actions now', a_sug_sub:'Products with the most money at risk. Apply the best action in one tap, or open the product to choose your own.', a_sug_none:'No urgent action needed. All products are on track 🎉',
 a_running:'Running for {d} days', a_today:'Started today', a_since:'{s} units sold since start (stock at start: {b})', a_left_now:'Stock now: {n}', a_pred:'AI expected {n} units to be left over',
 a_cancel:'Cancel', a_edit:'Edit', a_cancel_q:'Cancel this action? It will not count in your impact numbers.', a_cancelled:'Action cancelled', a_updated:'Action updated ✓', a_start_ok:'Action started ✓',
 a_prod:'Product', a_lotq:'Lot', a_result:'Result: {u} units saved, {v} recovered.', a_empty_f:'No action in this filter.', a_ended:'Ended', a_new_title:'Start a new action', a_best_tip:'Tip: Flash sale works best for 1–2 days, Buy 1 Get 1 for slow products, Return to supplier for unopened, long-expiry stock.',
 a_sum_run:'{n} actions are running right now.', a_sum_none:'No action is running. Start one from the AI recommendations below.', a_sum_best:'Best result so far: {t} ({u} units saved).'
});
Object.assign(I.hi, {
 g_title:'यह ग्राफ़ क्या दिखा रहा है', lot_sellpct:'एक्सपायरी से पहले इस लॉट का {p}% बिकने की उम्मीद', FLASH:'फ़्लैश सेल (कुछ घंटे)', BOGO:'एक के साथ एक फ़्री / कॉम्बो', RETURN:'सप्लायर को वापस', CANCELLED:'रद्द',
 dh_hello:'नमस्ते, {n}! 👋', dh_hello2:'आज आपकी दुकान का हाल', dh_score:'सुरक्षित स्टॉक', dh_score_sub:'आपके {p}% प्रोडक्ट एक्सपायरी से पहले बिकने की राह पर हैं।',
 dh_filter:'दिखाएं', dh_all:'सभी', dh_none:'इस समूह में कोई प्रोडक्ट नहीं।', dh_best:'यह करें', dh_view:'विवरण', dh_click:'टिप: टेबल फ़िल्टर करने के लिए चार्ट के किसी हिस्से पर टैप करें।',
 dg_split:'कुल {n} प्रोडक्ट में से {low} सुरक्षित हैं, {med} पर नज़र रखनी है, {hi} ज़्यादा जोखिम में हैं और {vh} बहुत ज़्यादा जोखिम में हैं।', dg_out:'अभी {n} प्रोडक्ट का स्टॉक खत्म है।',
 dg_money:'लगभग {v} कीमत का स्टॉक (आपकी कुल स्टॉक कीमत {t} का करीब {p}%) एक्सपायरी से पहले बिना बिके रह सकता है।', dg_top:'सबसे बड़ी चिंता: {name} — लगभग {left} यूनिट बच सकती हैं, कीमत {v}।',
 dg_safe:'अच्छी खबर: हर प्रोडक्ट एक्सपायरी से पहले बिकने की उम्मीद है।', dg_act:'{n} प्रोडक्ट पर अभी एक्शन ज़रूरी है (ज़्यादा या बहुत ज़्यादा जोखिम)।', dg_reorder:'{n} प्रोडक्ट जल्द खत्म होंगे और दोबारा मंगाने होंगे।',
 pf_total:'पिछले {d} दिनों में आपने {tot} यूनिट बेचीं — रोज़ लगभग {avg}।', pf_peak:'सबसे अच्छा दिन: {bd}, {bu} यूनिट। सबसे धीमा दिन: {wd}, {wu} यूनिट।',
 pf_up:'पिछले 7 दिनों की औसत बिक्री रोज़ {a} है, जो उससे पहले के 7 दिनों से {p}% ज़्यादा है।', pf_down:'पिछले 7 दिनों की औसत बिक्री रोज़ {a} है, जो उससे पहले के 7 दिनों से {p}% कम है।', pf_same:'पिछले 7 दिनों की औसत बिक्री रोज़ {a} है, उससे पहले के 7 दिनों जितनी ही।',
 pf_fc:'AI को अगले हफ़्ते रोज़ लगभग {n} यूनिट और अगले 3 हफ़्तों में लगभग {tot} यूनिट बिकने की उम्मीद है।', pf_cover:'इसी रफ़्तार से आपकी {s} यूनिट का स्टॉक लगभग {d} दिन चलेगा।', pf_cover_long:'इसी रफ़्तार से आपकी {s} यूनिट का स्टॉक 3 हफ़्ते से ज़्यादा चलेगा।',
 pf_noh:'अभी बिक्री का इतिहास कम है। असली पैटर्न देखने के लिए रोज़ की बिक्री दर्ज करें।',
 pm_best:'सबसे अच्छा महीना: {m} (रोज़ लगभग {v})। सबसे धीमा महीना: {w} (रोज़ लगभग {x})।', pm_gap:'सबसे अच्छे महीने में सबसे धीमे महीने से {x} गुना ज़्यादा बिकता है।',
 pm_now:'इस महीने ({m}) रोज़ लगभग {v} बिकता है, जो आपके औसत महीने से {p}% {dir} है।', pm_above:'ज़्यादा', pm_below:'कम', pm_one:'अभी सिर्फ़ एक महीने का डेटा है — और महीनों के साथ सीज़न का पैटर्न दिखेगा।',
 n_swing:'सबसे धीमे से सबसे व्यस्त महीने तक मांग लगभग {x}% बदलती है।', n_real_txt:'आपकी असली बिक्री में {m} सबसे मज़बूत महीना रहा (आपके औसत का {x} गुना)।',
 n_week_gap:'{b} पर {w} के मुकाबले {p}% ज़्यादा बिक्री होती है।', n_week_end:'वीकेंड पर औसत {a} यूनिट प्रति बिक्री-दिन है, जबकि बाकी दिनों में {b} ({p}% {dir})।', n_hi:'ज़्यादा', n_lo:'कम',
 n_cat_top3:'टॉप 3 कैटेगरी ({c}) मिलकर आपकी {p}% बिक्री करती हैं।', n_cat_low:'{c} सबसे कम बिकती है (बिक्री का {p}%)।',
 n_risk_total:'सभी कैटेगरी मिलाकर {v} कीमत का स्टॉक बिना बिके रह सकता है; अकेले {c} का हिस्सा {p}% है।', n_risk_next:'इसके बाद: {l}।',
 n_fast_txt:'{n} आपका सबसे तेज़ बिकने वाला प्रोडक्ट है: रोज़ {d} यूनिट, स्टॉक {s} (लगभग {c} दिन का स्टॉक)।', n_fast_low:'{n} तेज़ बिकता है लेकिन सिर्फ़ लगभग {c} दिन का स्टॉक बचा है। जल्द दोबारा मंगाएं।',
 n_slow_txt:'{n} सबसे देर में खत्म होगा: {s} यूनिट का स्टॉक लगभग {c} दिन की बिक्री के बराबर है।', n_slow_act:'{n} में बर्बादी का जोखिम {r} है। डिस्काउंट या बंडल के बारे में सोचें।',
 k_peak:'सबसे व्यस्त महीना', k_day:'सबसे अच्छा दिन', k_cat:'टॉप कैटेगरी', k_risk:'सबसे ज़्यादा पैसा जोखिम में',
 a_hero:'एक नज़र में एक्शन', a_total:'कुल एक्शन', a_run:'अभी चालू', a_done_n:'पूरे हुए', a_canc:'रद्द', a_units:'बचाई गई यूनिट', a_value:'वापस मिली कीमत',
 a_f_all:'सभी', a_f_active:'चालू', a_f_done:'पूरे हुए', a_f_canc:'रद्द', a_f_ai:'AI सुझाव', a_f_own:'मेरे अपने', a_search:'प्रोडक्ट खोजें...', a_new:'+ नया एक्शन शुरू करें', a_export:'CSV डाउनलोड',
 a_sug_title:'AI अभी ये एक्शन सुझाता है', a_sug_sub:'सबसे ज़्यादा पैसा जोखिम वाले प्रोडक्ट। एक टैप में सबसे अच्छा एक्शन लागू करें, या प्रोडक्ट खोलकर अपना चुनें।', a_sug_none:'कोई ज़रूरी एक्शन नहीं। सभी प्रोडक्ट सही राह पर हैं 🎉',
 a_running:'{d} दिन से चालू', a_today:'आज शुरू हुआ', a_since:'शुरू से अब तक {s} यूनिट बिकीं (शुरू में स्टॉक: {b})', a_left_now:'अभी स्टॉक: {n}', a_pred:'AI के अनुसार {n} यूनिट बच सकती थीं',
 a_cancel:'रद्द करें', a_edit:'बदलें', a_cancel_q:'यह एक्शन रद्द करें? यह आपके इम्पैक्ट आंकड़ों में नहीं गिना जाएगा।', a_cancelled:'एक्शन रद्द हो गया', a_updated:'एक्शन बदल गया ✓', a_start_ok:'एक्शन शुरू हो गया ✓',
 a_prod:'प्रोडक्ट', a_lotq:'लॉट', a_result:'नतीजा: {u} यूनिट बचीं, {v} वापस मिले।', a_empty_f:'इस फ़िल्टर में कोई एक्शन नहीं।', a_ended:'खत्म', a_new_title:'नया एक्शन शुरू करें', a_best_tip:'टिप: फ़्लैश सेल 1–2 दिन के लिए, धीमे प्रोडक्ट पर एक के साथ एक फ़्री, और बिना खुले लंबी एक्सपायरी वाले स्टॉक के लिए सप्लायर को वापसी बेहतर रहती है।',
 a_sum_run:'अभी {n} एक्शन चालू हैं।', a_sum_none:'कोई एक्शन चालू नहीं। नीचे AI सुझावों से शुरू करें।', a_sum_best:'अब तक का सबसे अच्छा नतीजा: {t} ({u} यूनिट बचीं)।'
});
