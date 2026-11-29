# PreServe - AI Food Waste Prevention (Spring Boot + HTML/CSS/JS)

## Run (Java 17+ and Maven)
    mvn spring-boot:run "-Dspring-boot.run.profiles=h2"      # no database setup needed
    mvn spring-boot:run                                       # MySQL (edit user/password in application.properties)
Open http://localhost:8080  -  demo login: demo@preserve.com / demo123

## What is new in version 2
- Stock is tracked per LOT (batch). Every lot has its own expiry, risk, sell-out day, discount and suggestions. Older expiry sells first (FEFO).
- Richer suggestions: discount with new price and money at risk, staged discount plan, bundle partner, counter placement, exchange with nearby shop, do-not-reorder, weekend and trend tips.
- "Your own plan" suggestion box: the shop owner can choose a different action and note; it is tracked in Actions.
- Plain-language explanation under every graph (English and Hindi). Insights page has point-wise details (season, weekday, categories, money at risk, fast/slow items, promotions, past actions, data used).
- Shop Exchange: nearby shops can offer surplus stock or request stock, see shop name, quantity and contact details, accept a reply, and mark hand-over (stock moves between inventories).
- Existing databases are upgraded automatically at start (Migrations.java). Demo neighbour shops are added once:
  sharma@preserve.com, gupta@preserve.com (password demo123). verma@preserve.com is far away (Gurugram) to show the distance filter.

## What is new in version 3
- Every graph now has a "What this graph shows" box that describes the real numbers of YOUR shop in words (counts, percentages, best/worst day or month, money at risk, forecast and stock cover) in English and Hindi.
- Dynamic UI: animated numbers, greeting hero with a Safe-stock ring, clickable risk chart that filters the product table, risk chips on Dashboard and Inventory, sell-through bars on stock lots, smooth card animations (respects reduced-motion).
- Actions page: summary cards, AI recommended actions with one-tap Apply, filters (running/completed/cancelled/AI/own) + search, live progress of running actions, Edit and Cancel, Start-new-action form, CSV export.
- New action types: Flash sale, Buy 1 Get 1 / combo, Return to supplier. New API: POST /api/interventions/{id}/cancel and /edit.

## Notes
- Shops need a phone number (and location or pincode) in My Shops to use the Exchange.
- Only stock that is still before its expiry date can be listed.
- For Railway/UTC servers add -Duser.timezone=Asia/Kolkata to the Dockerfile ENTRYPOINT so "today" matches India.
