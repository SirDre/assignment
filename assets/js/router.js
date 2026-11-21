/**
 * AG Store - Assignment 2
 *
 * Manages view switching and navigation link highlighting for the single-page application.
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
 *     - Ch 9 "Event Delegation" - one listener for many elements. 
 *
 * Author: Andre Gardiner
 */

// Shown when no view name is given, or an unknown one is.
const DEFAULT_VIEW = 'home';


// The Router class manages view switching and navigation link highlighting.
export class Router {
 
  constructor(views) {
    this.views = views;
    this.currentName = null;
  }
 
}
