/**
 * AG Store - Assignment 2
 *
 * The shopping cart: line items, persistence and money calculations.
 *
 * Only the product id and quantity are stored. Titles, prices and thumbnails
 * are looked up from the catalogue when the cart is displayed, so a saved
 * cart can never show a stale price.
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
 *     - Ch 9 "Number Validation" - parseInt() / parseFloat() / isNaN().
 *     - Ch 8 "Callback Functions" - the subscribe() listener list.
 *     - Ch 8 "Constants" - const is what protects these tables.
 * 
 * Author: Andre Gardiner
 */

import {
  SHIPPING_RATES,
  FREE_SHIPPING_THRESHOLD,
  CANADIAN_TAX_RATE
} from '../helpers.js';

// ShoppingCart class manages the cart lines, persistence, and calculations.
export class ShoppingCart {

  // Initializes the shopping cart with optional lines and an empty listener list.
  constructor(lines) {
    this.lines = lines ? lines : [];
    this.listeners = [];
  }
 


}
