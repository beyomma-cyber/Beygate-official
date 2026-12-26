BEY GATE — visual correction patch

Add the two files:
- visual-fix.css
- visual-fix.js

Then add these lines to index.html:
1) Immediately after the existing style.css link:
   <link rel="stylesheet" href="visual-fix.css">
2) Immediately after the existing app.js script:
   <script src="visual-fix.js"></script>

This patch:
- Uses product photography instead of emoji symbols.
- Centers a single filtered product card.
- Reduces unnecessary card height and keeps buttons aligned.
- Leaves product links, prices, search, categories, language controls and affiliate disclosure unchanged.

Note:
Images are remotely hosted on retailer/product image CDNs or product listing image hosts. If any host blocks hotlinking, that image falls back to a simple symbol. Product prices and stock remain subject to retailer changes. Affiliate tracking is still not activated.

GitHub access currently reports pull=true and push=false for the connected account, so this patch is prepared for upload but has not been committed to the live repository.
