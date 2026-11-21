/**
 * AG Store - Assignment 2
 *
 * The set of filters currently applied in the Browse view.
 *
 * Holding this in one small object - rather than reading the state back out
 * of the checkboxes every time - means the filter chips, the results list and
 * the sidebar are all driven from a single source of truth.
 *
 * Test Your Knowledge #4 covers all the operations needed here:
 * push() to add, indexOf() to look up, splice() to remove, sort() to order.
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
 *     - Ch 9 "Number Validation" - parseFloat() / isNaN() on the price boxes, and compare a values to detect empty fields.
 *     - Ch 8 "Objects" - the chip descriptions are object literals.
 *     - Ch 8 "Arrays" - push(), indexOf(), slice(), length, spread syntax. 
 *     - Ch 8 "Conditionals" + 8.4.1 "Truthy and Falsy".
 *     - Ch 8 "Concatenation" - template literals for the chip labels.
 *
 * Author: Andre Gardiner
 */


// The FilterStatus class keeps track of the currently applied filters in the Browse view.
export class FilterStatus {

    // Initializes the filter status to its default state.
    constructor() {
        this.reset();
    }
 
}
