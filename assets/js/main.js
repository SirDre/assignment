/**
 * AG Store - Assignment 2
 *
 * Application entry point.
 *
 * Loads the catalogue, restores the saved cart, registers the four views with the view switcher and attaches the handful of page-wide listeners.
 *
 * Reference:
 *   - Assignment 2 specification
 *   - The DummyJSON products API documentation and data
 *   - Fonts: Fraunces and Inter, via Google Fonts (stylesheet only — no JavaScript)
 *   - Styling: shop.merch.google - styling and color reference
 *   - MDN's guides on event delegation, fetch, <template> and localStorage
 *   - Fundamentals of Web Development, Chapters 8-10
 *     - Ch 10 "Classes" - class / constructor / methods.
 *     - Ch 10 "Modules" - import, and module scope instead of globals.
 *     - Ch 10 "Web Storage API" - the cart survives a page reload.
 *     - Ch 9 "Page Loading and the DOM" - DOMContentLoaded.
 *     - Ch 9 "Event Delegation" - one document listener opens and closes every modal panel.
 *     - Ch 9 "Using the Dataset Property" - data-dialog / data-close.
 *     - Ch 9 "Event Object" - event.target, used to tell a click on the panel's backdrop from a click inside the panel.
 *     - Ch 8 "Objects" - a plain object used as a lookup table, read with square-bracket notation (8.7.1).
 *     - Ch 8 "Callback Functions" - navigate() and addToCart() are passed into the views rather than imported by them.
 *     - Ch 8 "Hoisting" - navigate() is a function declaration, so the views may hold a reference to it before the router exists.
 *
 * Author: Andre Gardiner
 */

import { ShoppingCart } from './models/cart.js';
import { Product } from './models/product.js';
import { BrowseView } from './views/browse.js';
import { CartView } from './views/cart.js';
import { HomeView } from './views/home.js';
import { ProductView } from './views/product.js';
import { Router } from './router.js';
import {
  el,
  setRouter,
  navigate,
  hideViews,
  bindModalPanels,
  bindCartBadge,
  showToast
} from './helpers.js';
import {
  readJson,
  writeJson,
  removeItem,
  API_URL,
  STORAGE_KEY_CATALOGUE
} from './storage.js';


/** ---- main ----  */

// Main application function. Initializes the shopping app.
function shoppingApp() {

  hideViews(); // Hide all views initially.

  // Select the main content area of the page.
  const mainElement = document.querySelector('main');

  // Create the status panel for displaying messages to the user.
  const panel = el('section', 'status_panel');
  panel.appendChild(el('p', 'status_message', 'Loading the catalogue'));
  panel.appendChild(el('p', 'status_detail', 'One moment while the products are fetched.'));

  mainElement.appendChild(panel);   // Add the status panel to the main content area.

  // Load the cached catalogue, or fetch and cache it when localStorage is empty.
  const storedProducts = readJson(STORAGE_KEY_CATALOGUE);

  // Determine if there is a valid cached catalogue.
  const cached = Array.isArray(storedProducts) && storedProducts.length > 0;

  // Use cached products, otherwise fetch from the API and cache them.
  const cataloguePromise = cached ? Promise.resolve(storedProducts) : fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('API responded with ' + response.status + ' ' + response.statusText + '.');
        }
        return response.json();
      })
      .then((payload) => {
        let products = Array.isArray(payload.products) ? payload.products : [];

        if (products.length === 0) {
          throw new Error('API returned no products.');
        }

        writeJson(STORAGE_KEY_CATALOGUE, products); // Cache the fetched products.

        return products;
      });

  cataloguePromise
    .then((products) => {
      console.log('Loaded ' + products.length + ' products from ' + (cached ? 'localStorage.' : 'the API.'));
      return new Product(products);
    })
    .then((catalogue) => {

      // Remove the status panel once the catalogue has been loaded.
       panel.parentNode.removeChild(panel);

      // Restore the cart from localStorage, or start with an empty cart.
      const cart = new ShoppingCart();

      // Function to handle adding a product to the cart.
      const addToCart = (product) => {
        cart.add(product.id, 1);
        showToast(`Added ${product.title} to your cart.`);
      };

      // Define the views for the application.
      const views = {
        home: new HomeView(catalogue, cart, navigate, addToCart),
        browse: new BrowseView(catalogue, cart, navigate, addToCart),
        product: new ProductView(catalogue, cart, navigate),
        cart: new CartView(catalogue, cart, navigate)
      };

      // Initialize the router with the defined views.
      const router = new Router(views);

      setRouter(router); // Register the router for view callbacks.

      bindModalPanels(); // Bind the modal panels for the about dialog.

      bindCartBadge(cart); // Update the cart badge with the current cart count.

      router.render('home'); // Requirement 3: the home view is the one shown first.

      console.log('App loaded successfully.' + ' Router started with view: ' + router.currentName);
    })
    .catch((error) => {
      // The panel is removed on success.
      if (!panel.parentNode) {
        mainElement.appendChild(panel);
      }

      hideViews(); // No catalogue means no view has anything to show.

      panel.classList.add('status_panel_error');
      panel.querySelector('.status_message').textContent = 'The catalogue could not be loaded';
      panel.querySelector('.status_detail').textContent = 'Check your connection and try again. (' + error.message + ')';

      showToast(`Could not load. ${error.message}`, 'danger');
    });
}

// Wait for the DOM to be fully loaded before starting the app.
document.addEventListener('DOMContentLoaded', shoppingApp);
