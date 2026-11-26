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
    this.ROUTER = null;
  }

  /**
   * Registers the one navigation listener and displays the opening view.
   */
  start(name) {
    this.bindNavigationLinks();
    this.show(name ? name : DEFAULT_VIEW);
  }

  /**
   * Registers the active router for view callbacks used by the views.
   */
  setRouter(router) {
    this.ROUTER = router; // Set the active router for view callbacks.
  }

  /**
   * Returns the currently active router.
   */
  getRouter() {
    return this.ROUTER;
  }

  /**
   * Navigates to a different view using the router.
   */
  navigate(view, param) {
    if (this.ROUTER) {
      this.ROUTER.show(view, param); // Delegate the navigation to the active router.
    }
  }

  /**
   * Shows the requested view and hides all others.
   */
  show(name, param) {
    const wanted = this.views[name] ? name : DEFAULT_VIEW;
    
    const view = this.views[wanted]; // The view object corresponding to the requested view.

    // Hide all views except the one requested.
    for (let registeredName in this.views) {
      const element = this.views[registeredName].element;

      // Some views may be registered before their markup is available.
      if (!element) {
        continue;
      }

      if (registeredName === wanted) {
        element.classList.remove('hidden');
      } else {
        element.classList.add('hidden');
      }
    }

    this.currentName = wanted;
    this.markActiveLinks(wanted);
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
      const link = this.findNavigationLink(e.target);
      if (link) {
   
        e.preventDefault(); // Stop the browser from following the link.
        e.stopPropagation(); // Stop the event from bubbling up.

        this.show(link.dataset.view, link.dataset.param);
      }
    });
  }
  
  /**
   * Finds the closest ancestor element that is a navigation link, if any.
   */
  findNavigationLink(clicked) {

    const parent = clicked.parentNode;

    if (clicked.dataset && clicked.dataset.view) {
      return clicked;
    }
    if (parent && parent.dataset && parent.dataset.view) {
      return parent;
    }
    return null;
  }

  /**
   * Highlights the navigation link corresponding to the active view.
   */
  markActiveLinks(name) {
    const links = document.querySelectorAll('[data-nav]');
    
    for (let link of links) {
      if (link.dataset.nav === name) {
        link.classList.add('is_active');
      } else {
        link.classList.remove('is_active');
      }
    }
  }
}
