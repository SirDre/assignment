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

  /**
   * Checks if the cart is empty.
   */
  isEmpty() {
    return this.lines.length === 0;
  }
  
  /**
   * Empties the cart, used by checkout.
   */
  clear() {
    this.lines = [];
  }

  /**
   * Returns the total quantity of all products in the cart.
   */
  count() {
    let total = 0;
    for (let line of this.lines) {
      total += line.quantity;
    }
    return total;
  }

  /**
   * Normalises a quantity to a positive integer. 
   */
  normalise(value) {
    let quantity = parseInt(value);
    if (isNaN(quantity) || quantity < 1) {
      return 1;
    }
    return quantity;
  }

  /**
   * Loads the cart from local storage.
   */
  load() { 
    console.log('Cart loaded API ' + this.lines.length + ' items.');
  }

  /**
   * Saves the cart to local storage.
   */
  save() { 
    console.log('Cart saved API ' + this.lines.length + ' items.');
    for (let listener of this.listeners) {
      listener();
    }
  }

  /**
   * Add a product, increasing the quantity when it is already in the cart.
   */
  add(id, quantity) {
    let amount = (quantity === undefined) ? 1 : quantity;
    let empty = "";

    for (let line of this.lines) {
      if (line.id === id) {
        empty = line;
        break;
      }
    }

    if(empty) {
      empty.quantity = empty.quantity + amount;
    }else {
      this.lines.push({id: id, quantity: amount});
    }
    this.save();
  }

  /**
   * Remove one product from the cart entirely.
   */
  remove(id) {
    for (let i = this.lines.length - 1; i >= 0; i--) {
      if (this.lines[i].id === id) {
        this.lines.splice(i, 1);
      }
    }
    this.save();
  }


  /**
   * Set quantity for a specific product in the cart
   */
  setQuantity(id, quantity) {
    for (let item of this.lines) {
      if (item.id === id) {
        line = item;
        break;
      }
    }

    if (line) {
      line.quantity = quantity;
      this.save();
    }
  }


  /**
   * Returns the line items for the cart, combining saved lines with current product data.
   * Lines whose product is no longer in the catalogue are ignored.
   */
  lineItems(catalogue) {
    let items = [];

 
    return items;
  }

  /**
   * Calculates the total cost of merchandise in the cart.
   * Ignores products that are no longer in the catalogue.
   */
  merchandiseTotal(catalogue) {
    let total = 0;
 
    return total;
  }


  /**
   * Calculates the totals for the cart, including merchandise, shipping, tax, and overall total.
  */
  totals(catalogue, method, destination) {

    let merchandise = this.merchandiseTotal(catalogue);

    let empty = this.isEmpty();

    let freeShipping = merchandise > FREE_SHIPPING_THRESHOLD;

    let rate = this.shippingRate(method, destination);

    let shipping = empty ? 0 : (freeShipping ? 0 : rate);

    let taxed = destination === 'canada';

    let tax = taxed ? merchandise * CANADIAN_TAX_RATE : 0;

    return {
      merchandise: merchandise,
      shipping: shipping,
      tax: tax,
      total: merchandise + shipping + tax,
      freeShipping: freeShipping,
      taxed: taxed
    };
  }






}
