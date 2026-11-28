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
  bindCartBadge
} from './helpers.js';

/** ---- api ----  */


// API endpoint for fetching the product catalogue.
const API_URL = 'https://dummyjson.com/products?limit=100'; // import catalogue from '../data/data-minifed.json' with { type: 'json' };
 

/** ---- main ----  */


// Main application function. Initializes the shopping app.
function shoppingApp() {

  hideViews(); // Hide all views initially.

  // Select the main content area of the page.
  const mainElement = document.querySelector('main');

  // Create the status panel for displaying messages to the user.
  const panel = el('section', 'status_panel');
  panel.appendChild(el('p', 'status_message'));
  panel.appendChild(el('p', 'status_detail'));

  mainElement.appendChild(panel);   // Add the status panel to the main content area.

  // Load the product catalogue from the API.
  fetch(API_URL) // Fetch the product data from the API
    .then((response) => {
      if (!response.ok) {
        throw new Error('API responded with ' + response.status + ' ' + response.statusText + '.');
      }

      return response.json();
    })
    .then((payload) => {
      // Extract the products array from the payload.
      let products = Array.isArray(payload.products) ? payload.products : [];

      // Ensure that there are products returned from the API.
      if (products.length === 0) {
        throw new Error('API returned no products.');
      }

      console.log('Fetched products from API: ' + products.length + ' products.');

      return new Product(products, false);
    })
    .then((catalogue) => {

      // Remove the status panel once the catalogue has been loaded.
      panel.parentNode.removeChild(panel);

      // The cart starts empty (no stored data is read here).
      const cart = new ShoppingCart([]);

      // Function to handle adding a product to the cart.
      const addToCart = (product) => {
        cart.add(product.id, 1);
        console.log(`Added ${product.title} to your cart.`);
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

      router.start('home'); // Requirement 3: the home view is the one shown first.

      console.log('App loaded successfully.' + ' Router started with view: ' + router.currentName);
    })
    .catch((error) => {
      panel.classList.add('status_panel_error');
      panel.querySelector('.status_message').textContent = 'The catalogue could not be loaded';
      panel.querySelector('.status_detail').textContent = 'Check your connection and reload the page.';

      console.log('Could not load the product catalogue.', error);

      if (panel && panel.parentNode) {
        panel.parentNode.removeChild(panel);
      }
    });
}

// Wait for the DOM to be fully loaded before starting the app.
document.addEventListener('DOMContentLoaded', shoppingApp);
