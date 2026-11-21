/**
 * Assignment 1 - Single-page application milestone.
 *
 * Renders the first 20 products of the supplied catalogue as a grid of cards.
 * Clicking a thumbnail alerts the product id; clicking the "+" button alerts
 * the product id and title.
 *
 * Reference:
 *   - Assignment 1 specification
 *   - https://shop.merch.google/ 
 *   - Fundamentals of Web Development, Chapters 8-10
 * 
 * Authors: Andre Gardiner
 */

// The catalogue data is available via a static import
import catalogue from '../data/data-minifed.json' with { type: 'json' };

// verify the products array was created from the json file
console.log(catalogue);

/** Values that tune the application, gathered in one place. */
const CONFIG = {
  productLimit: 20,
  locale: 'en-CA',
  currency: 'CAD'
};

/** Price formatter */
const priceFormatter = new Intl.NumberFormat(CONFIG.locale, {
  style: 'currency',
  currency: CONFIG.currency
});


/** The products currently on screen, used by the click handler. */
let displayedProducts = [];

/** Items added to the cart during this session. */
let cartCount = 0;


/** ---- Data ----  */

/**
 * Finds a displayed product by its id. Replaces the keyed lookup previously used for this purpose.
 */
function findProduct(id) {
  for (let product of displayedProducts) {
    if (product.id === id) {
      return product;
    }
  }
  return null;
}

/**
 * Reads the products out of the catalogue and keeps only the first `limit`. 
 */
function selectProducts(source, limit) {

  if (source && Array.isArray(source.products)) {
    return source.products.slice(0, limit);
  }
  return [];

}


/** ---- Rendering ---- */

/**
 * Builds one product card by cloning the sample card declared in index.html.
 */
function createProductCard(product, template) {

  const card = template.cloneNode(true);
  const image = card.querySelector('.card_image');
  const cartButton = card.querySelector('[data-action="add_to_cart"]');

  const title = product.title;

  // image carries the same action as the View button and the one delegated listener below handles both.
  image.dataset.action = 'view_product';
  image.dataset.id = product.id;
  image.setAttribute('src', product.thumbnail);
  image.setAttribute('alt', title);

  // Broken or missing image URL: fall back to the CSS placeholder.
  image.addEventListener('error', function () {
    card.classList.add('card_no_image');
  });

  // Store the product id on the card for easy access later.
  card.dataset.id = product.id;

  card.querySelector('.card_title').textContent = title;
  card.querySelector('.card_price').textContent = priceFormatter.format(product.price);
 
  cartButton.dataset.id = product.id;
  cartButton.setAttribute('aria-label', `Add ${title} to cart`);

  return card;
}

/**
 * Renders the given products into the specified grid element.
 */
function renderProducts(products, grid) {
  const template = document.querySelector('#product_card_template .card');

  displayedProducts = products;

  // Remove the old cards a node at a time rather than assigning innerHTML.
  while (grid.firstChild) {
    grid.removeChild(grid.firstChild);
  }

  // Add the new product cards to the grid.
  for (let product of products) {
    grid.appendChild(createProductCard(product, template));
  }
}

/**
 * Shows how many products are on screen, or an explanation when there are none.
 */
function renderResultsStatus(count, message) {
  const countElement = document.querySelector('#results_count');
  const messageElement = document.querySelector('#results_message');

  countElement.textContent = count === 1 ? '1 product' : `${count} products`;

  if (count === 0) {
    messageElement.textContent = message ? message :
      'No products could be loaded.';
    messageElement.removeAttribute('hidden');
  } else {
    messageElement.setAttribute('hidden', 'hidden');
  }
}

/** 
 * Writes the current cart total into the header badge. 
 */
function renderCartCount() {
  let cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = cartCount;
  
}

/* --- Actions --- */

/**
 * Adds the given product to the cart and updates the cart count.
 */
function addProductToCart(product) {
  cartCount++;
  renderCartCount();
  alert(`Added to cart\n\nProduct id: ${product.id}\nTitle: ${product.title}`);
}

 
/* --- Event handling --- */

/**
 * Handles clicks on the product grid, delegating actions based on the clicked element's data attributes.
 */
function handleGridClick(e) {

  if (!e.target || !e.target.dataset || !e.target.dataset.action) {
    return;
  }

  const product = findProduct(Number(e.target.dataset.id));
  const action = e.target.dataset.action;

  if (product && action) {
    if (action === 'add_to_cart') {
      addProductToCart(product);
    }
  }
} 

/* --- Main  --- */

/** 
 * Entry point: wire the listeners, then fetch the catalogue and render the browse view once the data arrives. 
 * 
 */
function main() {
  const grid = document.querySelector('#product_grid');

  renderCartCount(); // Initialize the cart count in the header badge.

  renderResultsStatus(0, 'Loading products...'); // Show loading message initially.
  
  grid.addEventListener('click', handleGridClick); // Delegate click events on the product grid.

  const products = selectProducts(catalogue, CONFIG.productLimit); // Select a limited number of products from the catalogue.
 
  renderProducts(products, grid); // Render the selected products into the grid.
  renderResultsStatus(products.length); // Update the results status based on the number of products.
  renderCartCount(); // Update the cart count in the header badge.
 
}

// Wait for the DOM before touching it
document.addEventListener('DOMContentLoaded', main);
