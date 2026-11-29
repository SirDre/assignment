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
import {
    cloneTemplate,
    emptyElement,
    renderProductGrid,
    starsElement,
    sortProducts,
    formatTitle,
    DEFAULT_ORDER
} from '../helpers.js';


// BrowseView handles the rendering and interaction of the browse view, including filters, sorting, and product grid.
export class BrowseView {

    // Handles rendering the browse view, including filters, sorting, and product grid.
    constructor(catalogue, cart, navigate, addToCart) {
        this.catalogue = catalogue;
        this.cart = cart;
        this.navigate = navigate;
        this.addToCart = addToCart;
        this.sort = DEFAULT_ORDER;
        this.isBuilt = false;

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

    /**
      * Renders the browse view, optionally pre-selecting a category.
    */
    render(category) {
        if (!this.isBuilt) {
            this.buildCategoryFilters();
            this.buildRatingFilters();
            this.bindEvents();
            this.isBuilt = true;
        }

        // If a category is provided, reset the filters and pre-select the category.
        if (category) {
            this.filters.reset();
            this.filters.toggleCategory(category, true); // Pre-select the given category filter
            this.syncControls();
        }

        this.apply();
    }

    /**
     * Renders the active filter chips in the UI.
     * Clears the existing chips and adds new ones for each active filter.
     * Each chip includes a label and a remove button that allows the user to clear the filter.
     * The chips are updated whenever the filters change.
     * Called whenever the filter state changes to keep the UI in sync.
    */
    renderChips() {
        const chips = this.filters.chips();

        emptyElement(this.chipList); // Clear existing chips before rendering new ones

        for (const chip of chips) {
            const node = cloneTemplate('chip_template', '.chip');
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

    /** ---- building the sidebar ----  */

    /**
      * Builds the category checkboxes from the catalogue data.
    */
    buildCategoryFilters() {
        const counts = this.catalogue.categoryCounts();

        // import emptyElement from '../ui.js' - Clear the existing category list before rebuilding it.
        emptyElement(this.categoryList);

        const categories = this.catalogue.categories();

        // Build each category checkbox and append it to the list.
        for (let index = 0; index < categories.length; index++) {
            const category = categories[index];
            const count = counts[category] === undefined ? 0 : counts[category];
            const item = this.createCheckbox(category, formatTitle(category), count);
            this.categoryList.appendChild(item);
        }
        console.log(`Built category filters. Total categories: ${categories.length}`);
    }

    /**
     * Builds the rating checkboxes, highest first, each labelled with stars.
     */
    buildRatingFilters() {
        const counts = this.catalogue.ratingCounts();

        emptyElement(this.ratingList);

        // Build the rating checkboxes from lowest to highest, skipping any with zero count.
        for (let stars = 0; stars <= 5; stars++) {

            let count = counts[stars] === undefined ? 0 : counts[stars]; // Get the count for this star rating
            let item = this.createCheckbox(`${stars}`, '', count); // Create the checkbox for this star rating

            item.querySelector('.checkbox_text').appendChild(starsElement(stars));
            item.querySelector('.checkbox_input').setAttribute('aria-label', `${stars} stars and up to ${stars + 1}`);

            this.ratingList.appendChild(item);
        }
    }

    /**
      * Creates a checkbox list item for the filters.
    */
    createCheckbox(value, label, count) {
        const item = cloneTemplate('checkbox_filter_template', '.checkbox_item');
        item.querySelector('.checkbox_input').value = value;
        item.querySelector('.checkbox_text').textContent = label;
        item.querySelector('.checkbox_count').textContent = count;
        return item;
    }


    /** ---- events ----  */

    /**
      * Attaches the event listeners for all filter inputs and the sort select.
    */
    bindEvents() {
        // Listen for input events on the name filter.
        this.nameInput.addEventListener('input', () => {
            this.filters.name = this.nameInput.value;
            this.apply();
        });
        // Listen for changes on the category checkboxes.
        this.categoryList.addEventListener('change', (event) => {
            let box = event.target;
            if (box && box.nodeName.toLowerCase() === 'input') {
                this.filters.toggleCategory(box.value, box.checked);
                this.apply();
            }
        });
        // Listen for changes on the rating checkboxes.
        this.ratingList.addEventListener('change', (event) => {
            let box = event.target;
            if (box && box.nodeName.toLowerCase() === 'input') {
                this.filters.toggleRating(parseInt(box.value), box.checked);
                this.apply();
            }
        });
        console.log(`Bound events for filters and sort select.`);

        // The two price boxes behave identically, so one small array pairs each box with its corresponding bound.
        const priceBoxes = [
            ['over', this.priceOverInput],
            ['under', this.priceUnderInput]
        ];

        // Listen for input events on the price boxes.
        for (let i = 0; i < priceBoxes.length; i++) {
            const pair = priceBoxes[i];
            const bound = pair[0];
            const input = pair[1];

            // Listen for input events on the price box and update the filter state accordingly.
            input.addEventListener('input', () => {
                this.filters.setPrice(bound, input.value);
                this.apply();
            });

        }

        // Listen for changes on the sort select.
        // Changing the sort order deliberately leaves the filters alone.
        this.sortSelect.addEventListener('change', () => {
            this.sort = this.sortSelect.value;
            this.apply();
        });

        // One listener for every chip. Each remove button holds only a "times"
        // character, so event.target is the button, and the filter it switches off
        // is read from its own data-* attributes (Ch 9, 9.3.6).
        this.chipList.addEventListener('click', (event) => {
            const button = event.target;
            if (button && button.nodeName.toLowerCase() === 'button') {
                this.filters.remove(button.dataset.type, button.dataset.value);
                this.syncControls();
                this.apply();
            }
        });

        // Both "Clear all" buttons (sidebar and chip row) share this handler.
        const clearButtons = document.querySelectorAll('[data-action="clear_filters"]');

        // Attach click event listeners to all clear filter buttons.
        for (let button of clearButtons) {
            button.addEventListener('click', () => this.clearFilters());
        }
    }

    // Switches every filter off and redraws.
    clearFilters() {
        this.filters.reset();
        this.syncControls();
        this.apply();
    }


    /** ---- rendering ----  */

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
        const matches = sortProducts(this.catalogue.filter(this.filters.toCriteria()), this.sort);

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
