/**
 * AG Store - Assignment 2
 *
 * Shopping cart view: line items, shipping options, totals and checkout.
 *
 * All of the money arithmetic lives in the ShoppingCart model; this file is
 * only responsible for putting those numbers on screen and for reacting to
 * the controls.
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
 *     - Ch 9  "Templates" - each row is a clone of a <template>.
 *
 * Author: Andre Gardiner
 */


// Cart view class for the AG Store. Handles rendering the shopping cart, line items, shipping options, and checkout.
export class CartView {

  constructor(catalogue, cart, navigate) {
    this.catalogue = catalogue;
    this.cart = cart;
    this.navigate = navigate;
    this.isBuilt = false;

    // The main container element for the cart view.
    this.element = document.querySelector('#cart');
    this.rowsBody = document.querySelector('#cart_rows');
    this.table = document.querySelector('#cart_table');
    this.emptyMessage = document.querySelector('#cart_empty_message');
    this.summaryLine = document.querySelector('#cart_summary_line');
    this.methodSelect = document.querySelector('#shipping_method');
    this.destinationSelect = document.querySelector('#shipping_destination');
    this.checkoutButton = document.querySelector('#checkout_button');
    this.shippingNote = document.querySelector('#shipping_note');
  }
 
}
