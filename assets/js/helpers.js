/**
 * AG Store - Assignment 2
 *
 * Helper functions for user-interface.
 *
 * Everything in here is used by more than one view: product cards, element creation, formatting, images, and modal panels.
 *
 * Reference:
 *   - Assignment 2 specification
 *   - The DummyJSON products API documentation and data
 *   - Fonts: Fraunces and Inter, via Google Fonts (stylesheet only — no JavaScript)
 *   - Styling: shop.merch.google - styling and color reference
 *   - MDN's guides on event delegation, fetch, <template> and localStorage
 *   - Fundamentals of Web Development, Chapters 8-10
 *     - Ch 10 "Classes" - class / constructor / methods.
 *     - Ch 9 "Event Delegation" - one listener for many elements.
 *     - Ch 9 "Using the Dataset Property" - data-view / data-param.
 *     - Ch 9 "DOM Manipulation Methods" - createElement(), appendChild(), removeChild(), setAttribute().
 *     - Ch 9 "Event Object" - preventDefault() so an <a href="#"> does not jump.
 *     - Ch 8 "Objects" - the shipping-rate table is a plain object read with square-bracket notation (8.7.1).
 *     - Ch 8 "Constants" - const is what protects these tables.
 *     - Ch 8 "For Loops" - the for...in loop over an object's properties.
 *     - Ch 8 "Arrow Syntax" - arrow functions keep the surrounding this.
 * Author: Andre Gardiner
 */

// Shipping methods offered in the cart view, in display order. 
export const SHIPPING_METHODS = {
  standard: 'Standard',
  express: 'Express',
  priority: 'Priority'
};

// Shipping destinations offered in the cart view, in display order. 
export const DESTINATIONS = {
  canada: 'Canada',
  usa: 'United States',
  mexico: 'Mexico',
  international: 'International'
};

// Flat shipping cost in dollars, looked up by [method][destination]. Object literals.
export const SHIPPING_RATES = {
  standard: { canada: 10, usa: 15, mexico: 15, international: 30 },
  express: { canada: 15, usa: 35, mexico: 35, international: 50 },
  priority: { canada: 35, usa: 50, mexico: 50, international: 70 }
};

// Month labels used by formatDate(). 
export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// The default sort order for the catalogue.
export const DEFAULT_ORDER = 'name';

// Sales tax rate, charged on Canadian destinations only.
export const CANADIAN_TAX_RATE = 0.05;

// Free shipping threshold in dollars.
export const FREE_SHIPPING_THRESHOLD = 300;



/** ---- Elements ----  */


/**
 * Creates an element without building markup from strings. 
 */
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

/**
 * Clones a template and returns the root element inside it. 
 */
export function cloneTemplate(templateId, selector) {
  const template = document.getElementById(templateId);
  const clone = template.content.cloneNode(true);
  return clone.querySelector(selector);
}

/**
 * Empties an element of all its children.
 */
export function emptyElement(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}


/** ---- Modal panels ----  */

/**
 * Shows a modal panel. 
 */
export function openModal(id) {
  document.querySelector('#' + id).classList.remove('hidden');
}

/**
 * Hides a modal panel. 
 */
export function closeModal(id) {
  document.querySelector('#' + id).classList.add('hidden');
}
 
