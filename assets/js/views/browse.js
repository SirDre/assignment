/**
 * AG Store - Assignment 2
 *
 * Browse view: the filter sidebar, the sort control and the results grid.
 * Handles the rendering and interaction of the browse view, including filters, sorting, and product grid.
 * Provides methods to build and render the filter sidebar, handle user interactions, and update the product grid accordingly.
 *
 *
 * Reference:
 *   - Assignment 2 specification
 *   - The DummyJSON products API documentation and data
 *   - Fonts: Fraunces and Inter, via Google Fonts (stylesheet only — no JavaScript)
 *   - Styling: shop.merch.google - styling and color reference
 *   - MDN's guides on event delegation, fetch, <template> and localStorage
 *   - Fundamentals of Web Development, Chapters 8-10
 *     - Ch 10 "Classes" - class / constructor / methods.
 *     - Ch 10 "Modules" - export, and module scope instead of globals.
 *     - Ch 9 "Event Delegation" - one change listener per filter group and one click listener
 *     - Ch 9 "Using the Dataset Property" - remove button carries the filter it represents in data
 *     - Ch 9 "Form Events" - the change event on the checkboxes and the <select>
 *
 * Author: Andre Gardiner
 */

// BrowseView class handles the rendering and interaction of the browse view.
import { renderProductGrid } from '../helpers.js';

export class BrowseView {

    // Handles rendering the browse view, including filters, sorting, and product grid.
    constructor(catalogue, cart, navigate, addToCart) {
        this.catalogue = catalogue;
        this.cart = cart;
        this.navigate = navigate;
        this.addToCart = addToCart; 

        // The main container element for the browse view.
        this.element = document.querySelector('#browse');
        this.nameInput = document.querySelector('#filter_name');
        this.categoryList = document.querySelector('#filter_categories');
        this.ratingList = document.querySelector('#filter_ratings');
        this.priceOverInput = document.querySelector('#filter_price_over');
        this.priceUnderInput = document.querySelector('#filter_price_under');
        this.sortSelect = document.querySelector('#sort_order');
        this.chipList = document.querySelector('#chip_list');
        this.activeFilters = document.querySelector('#active_filters');
        this.countElement = document.querySelector('#results_count');
        this.messageElement = document.querySelector('#results_message');
        this.grid = document.querySelector('#product_grid');
    }

    render() {
        if (!this.grid) {
            return;
        }
        renderProductGrid(
            this.grid,
            this.catalogue.products,
            (product) => this.navigate('product', product.id),
            (product) => this.addToCart(product)
        );
        if (this.countElement) {
            this.countElement.textContent = `${this.catalogue.products.length} products`;
        }
    }

}
