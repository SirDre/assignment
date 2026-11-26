/**
 * AG Store - Assignment 2
 *
 * Single product view: gallery, details, specifications/reviews tabs and a strip of related products.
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
 *     - Ch 8 "Objects" - a plain object used as a lookup table, read with square-bracket notation (8.7.1).
 *     - Ch 8 "Arrays" - push(), indexOf(), slice(), length, spread syntax.
 *     - Ch 8 "Functions" - defining and invoking functions, passing arguments.
 *
 * Author: Andre Gardiner
 */

import { formatPrice, setImage } from '../helpers.js';

// Product view class. Handles rendering the single product page, including gallery, details, specifications, reviews, and related products.
export class ProductView {

    constructor(catalogue, cart, navigate) {
        this.catalogue = catalogue;
        this.cart = cart;
        this.navigate = navigate;
        this.product = null;

        // The main container element for the single product view.
        this.element = document.querySelector('#singleproduct');
        this.quantityInput = document.querySelector('#product_quantity');
        this.mainImage = document.querySelector('#product_image');
        this.thumbList = document.querySelector('#product_thumbs');
    }

    render(productId) {
        const id = parseInt(productId);
        const product = this.catalogue.byId(id);
        if (!product) {
            return;
        }

        this.product = product;
        setImage(this.mainImage, product.thumbnail, product.title);

        const title = document.querySelector('#product_title');
        const price = document.querySelector('#product_price');
        const description = document.querySelector('#product_description');
        if (title) title.textContent = product.title;
        if (price) price.textContent = formatPrice(product.price);
        if (description) description.textContent = product.description || '';
    }

}
