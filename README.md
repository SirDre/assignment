# Assignment 1

A single-page product browser that renders the first 20 products from the supplied JSON catalogue as a grid of cards, with no front-end framework and no third-party JavaScript.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | single HTML. Includes the header, footer, view, dialog, and the product card. |
| `assignment1.js` | Assignment module. Imports the catalogue, renders the cards, and handles clicks. |
| `styles.css` | All styling. Design and custom properties, responsive card grid. |
| `data-minifed.json` | The catalogue data. **docs/assets/data/data-minifed.json** |


## Milestone 1
 ### Functionality (products displayed, buttons and images work, hosting).
 - Reads `products` out of `data-minifed.json` and displays the first 20.
 - Each card shows the thumbnail from the data file, the title, and the price.
 - Clicking a thumbnail alerts the product id.
 - Clicking the `+` button alerts the product id and title, and bumps the header cart badge.


# Assignment2

A complete storefront that lives in one HTML page:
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

## Load the catalogue with fetch
  ### Know the shape of what is fetch: https://dummyjson.com/products?limit=100
  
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
  index.html
  assets/
    data/
      data-minifed.json
      data-pretty.json
    css/
      style.css
    js/
      helpers.js       helpers: imported and shared functions and constants
      main.js          main: entry point to fetch, wire everything up
      router.js        router: shows one view, hides the rest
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

## References:

Built by Andre Gardiner.
- Repository: <https://github.com/SirDre/assignment/>
- Webpage: <https://sirdre.github.io/assignment/>
- The DummyJSON products API documentation and data
- Fonts: Fraunces and Inter, via Google Fonts (stylesheet only — no JavaScript)
- Styling: shop.merch.google - styling and color reference
- MDN's guides on event delegation, fetch, <template> and localStorage
- w3schools guides on html
- Fundamentals of Web Development

