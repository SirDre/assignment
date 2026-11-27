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


import { FilterStatus } from '../models/filter.js';
import { cloneTemplate, renderProductGrid, sortProducts, emptyElement } from '../helpers.js';
// BrowseView handles the rendering and interaction of the browse view, including filters, sorting, and product grid.
export class BrowseView {

    // Handles rendering the browse view, including filters, sorting, and product grid.
    constructor(catalogue, cart, navigate, addToCart) {
        this.catalogue = catalogue;
        this.cart = cart;
        this.navigate = navigate;
        this.addToCart = addToCart; 

        // Initialize the filter status object to keep track of the current filter state.
        this.filters = new FilterStatus();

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

    /** ---- rendering ----  */

    /**
      * Renders the browse view, optionally pre-selecting a category.
    */
    render(category) {
        if (!this.isBuilt) {
            this.isBuilt = true;
        }

        if (category) {
            this.filters.categories = [category]; // Set the category filter to the specified category
            this.syncControls();
        }

        this.apply();
    }
    
    /**
      * Renders the active filter chips.
    */
    renderChips() {
        const chips = this.filters.chips();

        emptyElement(this.chipList); // Clear existing chips before rendering new ones

        for (const chip of chips) {
            const node = cloneTemplate('chip_template', '.chip');
            if (!node) {
                continue;
            }
            node.querySelector('.chip_text').textContent = chip.label;

            const button = node.querySelector('.chip_remove');
 
            button.dataset.type = chip.type;
            button.dataset.value = chip.value;
            button.setAttribute('aria-label', `Remove filter ${chip.label}`);

            this.chipList.appendChild(node);
        }

        if (chips.length === 0) {
            this.activeFilters.classList.add('hidden');
        } else {
            this.activeFilters.classList.remove('hidden');
        }
    }

    /**
      * Pushes the filter state back into the sidebar controls. Needed whenever
      * the state changes from somewhere other than the controls themselves,
      * such as removing a chip or following a department tile.
    */
    syncControls() {
        this.nameInput.value = this.filters.name;
        this.priceOverInput.value = this.filters.priceOver === null ? '' : this.filters.priceOver;
        this.priceUnderInput.value = this.filters.priceUnder === null ? '' : this.filters.priceUnder;
 
        // the checked property is both readable and writable.
        for (let box of this.categoryList.querySelectorAll('.checkbox_input')) {
            box.checked = this.filters.hasCategory(box.value);
        }

        // the checked property is both readable and writable.
        for (let box of this.ratingList.querySelectorAll('.checkbox_input')) {
            box.checked = this.filters.hasRating(parseInt(box.value));
        }
    }

    /**
      * The single refresh path: filter, sort, then redraw the results, the
      * count and the chips.
    */
    apply() {
        const matches = sortProducts(this.catalogue.filter(this.filters.toCriteria()), this.sortSelect.value);

        renderProductGrid(
            this.grid,
            matches,
            (product) => this.navigate('product', product.id),
            (product) => this.addToCart(product)
        );
        this.renderCount(matches.length);
        this.renderChips();
    }

    /**
      * Updates the result count and the "nothing matched" message. 
    */
    renderCount(total) {
        this.countElement.textContent = total === 1 ? '1 product' : `${total} products`;

        if (total === 0) {
            this.messageElement.textContent = this.filters.isEmpty()
                ? 'There are no products to show.'
                : 'No products match these filters. Try removing one of them, or clear them all.';
            this.messageElement.classList.remove('hidden');
        } else {
            this.messageElement.classList.add('hidden');
        }
    }



}
