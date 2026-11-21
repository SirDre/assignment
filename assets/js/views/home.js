/**
 * AG Store - Assignment 2
 *
 * Home view: hero banner, department tiles and a featured product strip.
 *
 * The content here is derived from the catalogue rather than hard-coded, so
 * the departments shown always match the data that was actually loaded.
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
 *     - Ch 9 "Templates" - appendChild(), addEventListener() and the <template> clone.
 *     - Ch 8 "Closures" - each tile handler remembers its own category.
 *     - Ch 8 "Arrow Syntax" - the callbacks passed to the product grid.
 *
 * Author: Andre Gardiner
 */


// Home view class for the AG Store. Handles rendering the hero banner, department tiles, and featured products.
export class HomeView {

    // Builds and manages the home view elements, including the hero banner, department tiles, and featured products.
    constructor(catalogue, cart, navigate, addToCart) {
        this.catalogue = catalogue;
        this.cart = cart;
        this.navigate = navigate;
        this.addToCart = addToCart;

        // The main container element for the home view.
        this.element = document.querySelector('#home');
    }
 
}
