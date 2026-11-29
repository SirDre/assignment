# Assignment 2

A complete storefront that lives in one HTML page:
- Requesting/fetching all the data ONCE from localStorage
- Four views (home, browse, single product, cart)
- About modal
- Hash Router
- No front-end framework and no third-party JavaScript.


## Milestone 2
 ### Functionality (visual design , programming design and documentation , functionality).
 - fetch products from https://dummyjson.com/products?limit=100 on load at a limit (100)
 - show a Home view with a hero, live statistics and department tiles built from the data
 - show a Browse view that filters by name, category, star rating and price, sorts five ways, and shows each active filter as a chip you can click off
 - show a Product view with an image gallery, a lightbox, and tabs for specifications and reviews
 - show a Cart view that totals merchandise, applies flat-rate shipping by method and destination.
 - optional: charges 5% tax on Canadian orders, and ships free over $300


## Data

Products come from the DummyJSON products API (`https://dummyjson.com/products?limit=100`), fetched once on first load and
then cached in `localStorage` under `ag_store_catalogue`.

Later visits read the cache, so the catalogue appears instantly and the API is not called again.

  Fetch envelope, not an array:
  ``` 
    {
      "products": [ { ... }, { ... } ],   // the array you want
      "total": 194,
      "skip": 0,
      "limit": 100
    }
  ```
   
## File Locations

```
assignment/
  index.html       template: all four views, the dialogs and elements
  helpers.js       helpers: shared UI, formatting, sorting, modals, toasts 
  main.js          main: entry point to fetch, wire everything up
  router.js        router: shows one view, hides the rest
  storage.js       localStorage: catalogue stored/fetches in localStorage  
  assets/
    data/
      data-minifed.json
      data-pretty.json
    css/
      style.css        design tokens and all styling
    js/
      models/
        product.js     catalogue: query, filter, count
        cart.js        cart: lines, totals, shipping, tax
        filter.js      filter: which filters are switched on
      views/
        home.js        home: hero, tiles, featured strip
        browse.js      browse: sidebar, chips, results grid
        product.js     product: one product in detail
        cart.js        cart: the cart table and summary
```


## Cart calculations

The cart persists in `localStorage` under `ag_store_cart`. 


| Method | Canada | USA / Mexico | International |
| --- | --- | --- | --- |
| Standard | $10 | $15 | $20 |
| Express | $25 | $25 | $30 |
| Priority | $35 | $50 | $50 |

- **Free shipping** on merchandise totals over **$300**.
- **Tax** is 5% and is charged on Canadian destinations only.

Checkout confirms the order total, empties the cart and returns.

Only the product id and quantity are stored. Titles, prices and thumbnails are looked up from the catalogue when the cart is drawn, so a saved cart can never show a old price.

## References:

Built by Andre Gardiner.
- Repository: <https://github.com/SirDre/assignment/>
- Webpage: <https://sirdre.github.io/assignment/>
- The DummyJSON products API documentation and data
- Fonts: Fraunces and Inter, via Google Fonts (stylesheet only — no JavaScript)
- Styling: shop.merch.google - styling and color reference
- MDN's guides on event delegation, fetch, template and localStorage
- w3schools guides on html
- Fundamentals of Web Development

