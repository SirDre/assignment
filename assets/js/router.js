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

  /**
   * Registers the one navigation listener and displays the opening view.
   */
  render(name) {
    this.bindNavigationLinks(); // Register the navigation link click listener.
    this.show(name ? name : DEFAULT_VIEW);
  }

  /**
   * Shows the requested view and hides all others.
   */
  show(name, param) {
    let wanted = this.views[name] ? name : DEFAULT_VIEW;
    let view = this.views[wanted]; // The view object corresponding to the requested view.

    // Hide all views except the one requested.
    for (let registeredName in this.views) {
      let element = this.views[registeredName].element;

      if (registeredName === wanted) {
        element.classList.remove('hidden');
      } else {
        element.classList.add('hidden');
      }
    }

    this.currentName = wanted;
    this.markActiveLinks(wanted);

    // Call the view's render method if it exists, passing any additional parameter.
    if (view && typeof view.render === 'function') {
      view.render(param);
    }

    console.log(`Showing view: ${wanted}`);

  }

  /**
   * Finds the closest ancestor element that is a navigation link, if any.
   */
  bindNavigationLinks() {
    document.addEventListener('click', (e) => {
      let link = this.findNavigationLink(e.target);
      // If a navigation link was clicked, show the corresponding view.
      if (link) {
        e.preventDefault(); // Stop the browser from following the link.
        e.stopPropagation(); // Stop the event from bubbling up.

        this.show(link.dataset.view, link.dataset.param);
      }
    });
  }

  /**
   * Finds the nearest element at or above the click that carries data-view.
   */
  findNavigationLink(clicked) {
    let node = clicked;

    // Traverse up the DOM tree to find an element with a data-view attribute.
    while (node && node.dataset) {
      if (node.dataset.view) {
        return node;
      }
      node = node.parentElement;
    }
    return null;
  }

  /**
   * Highlights the navigation link corresponding to the active view.
   */
  markActiveLinks(name) {
    let links = document.querySelectorAll('[data-nav]');

    // Loop through all navigation links and update their active state based on the current view.
    for (let link of links) {
      if (link.dataset.nav === name) {
        link.classList.add('is_active');
      } else {
        link.classList.remove('is_active');
      }
    }
  }
}
