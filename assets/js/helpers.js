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
  standard: { canada: 10, usa: 15, mexico: 15, international: 20 },
  express: { canada: 25, usa: 25, mexico: 25, international: 30 },
  priority: { canada: 35, usa: 50, mexico: 50, international: 50 }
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


/** ---- Router ----  */

/**
 * The router instance used for navigation between views.
 */
let ROUTER = null;

 
/**
 * Navigates to a different view using the router.
 */
export function navigate(view, param) {
  if (ROUTER) {
    ROUTER.show(view, param);
  }
}

/**
 * Registers the active router for callbacks passed to the views.
 */
export function setRouter(router) {
  ROUTER = router;
}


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
  const node = clone.querySelector(selector);
  if (!node) {
    console.error(`Selector not found in template ${templateId}: ${selector}`);
    return null;
  }
  return node;
}

/**
 * Empties an element of all its children.
 */
export function emptyElement(node) {
  if (!node) {
    console.log('Undefined.');
    return;
  }
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}


/** ---- Sorting ----  */

/**
 * Compares two strings for alphabetical order, case-insensitive.
 * 
 */
export function compareText(a, b) {
  const first = ('' + a).toLowerCase();
  const second = ('' + b).toLowerCase();
  if (first < second) {
    return -1;
  }
  if (first > second) {
    return 1;
  }
  return 0;
}

/**
 * Sorts a copy of an array of products based on the specified order.
 */
export function sortProducts(products, order) {
  /* Ch 8 "spread syntax ... provides a new way to create an array from one or more existing arrays", used here to copy before sorting. */
  const sorted = [...products];

  // Insertion sort is used below to order the products according to the compare function.
  for (let i = 1; i < sorted.length; i += 1) {
    let product = sorted[i];
    let position = i - 1;

    while (position >= 0 && compareProducts(sorted[position], product, order) > 0) {
      sorted[position + 1] = sorted[position];
      position -= 1;
    }
    sorted[position + 1] = product;
  }
  return sorted;
}

/**
 * Compares two product objects for the selected sort order.
 */
export function compareProducts(first, second, order) {
  let comparison = 0;

  if (order === 'price_asc') {
    comparison = parseFloat(first.price) - parseFloat(second.price);
  } else if (order === 'price_desc') {
    comparison = parseFloat(second.price) - parseFloat(first.price);
  } else if (order === 'category') {
    comparison = compareText(first.category, second.category);
  } else if (order === 'rating') {
    comparison = parseFloat(second.rating) - parseFloat(first.rating);
  } else {
    comparison = compareText(first.title, second.title);
  }

  if (comparison === 0 && order !== 'name') {
    comparison = compareText(first.title, second.title);
  }

  return comparison;
}

/** ---- Images ----  */


/**
 * Sets the source and alt text for an image, and marks a placeholder if loading fails.
 */
export function setImage(image, source, alt, placeholderTarget) {
  let target = placeholderTarget;

  if (!target) {
    target = image.parentNode;
  }

  if (target) {
    target.classList.remove('no_image');
  }

  /* The src and alt properties of an <img> element. */
  image.src = source ? source : '';
  image.alt = alt;
  image.addEventListener('error', function () {
    if (target) {
      target.classList.add('no_image');
    }
  });

}


/** ---- Product Grid ----  */

/**
 * Renders a grid of product cards into the specified container element.
 */
export function renderProductGrid(gridElement, products, onView, onAddToCart) {
  const templateElement = document.querySelector('#product_card_template');

  if (!templateElement) {
    console.log('Product card template not found');
    return;
  }

  if (!gridElement) {
    return;
  }

  const template = templateElement.content.querySelector('.card');

  // Clear existing products
  emptyElement(gridElement);

  // Render each product card
  for (let product of products) {
    let card = template.cloneNode(true);
    let imageLink = card.querySelector('.card_image_link');
    let image = card.querySelector('.card_image');
    let titleLink = card.querySelector('.card_title_link');
    let title = card.querySelector('.card_title');
    let rating = card.querySelector('.card_rating');
    let price = card.querySelector('.card_price');
    let viewButton = card.querySelector('.card_view');
    let addButton = card.querySelector('.card_add');

    // Set product image
    setImage(image, product.thumbnail, product.title, card);

    // Set title text
    if (title) {
      title.textContent = product.title;
    }
    // Set title link click event
    if (titleLink) {
      titleLink.addEventListener('click', (event) => {
        event.preventDefault();
        onView(product);
      });
    }
    // Set image link click event
    if (imageLink) {
      imageLink.addEventListener('click', (event) => {
        event.preventDefault();
        onView(product);
      });
    }
    // Set rating
    if (rating) {
      emptyElement(rating);
      rating.appendChild(starsElement(product.rating, true));
    }
    // Set price
    if (price) {
      price.textContent = formatPrice(product.price);
    }
    // Set view and add to cart buttons
    if (viewButton) {
      viewButton.addEventListener('click', () => onView(product));
    }
    // Set add to cart button
    if (addButton) {
      addButton.addEventListener('click', () => onAddToCart(product));
    }

    gridElement.appendChild(card);
  }
}

/** ---- Formatting ----  */

/**
 * Formats a numeric amount as a price string, e.g. "$9.99". 
 */
export function formatPrice(amount) {
  let value = parseFloat(amount);
  if (isNaN(value)) {
    return '$0.00';
  }
  return '$' + value.toFixed(2);
}

/**
 * Formats a date string into a human-readable date, e.g. "January 1, 2024". 
 */
export function formatDate(dateString) {
  let date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return '';
  }

  return MONTH_NAMES[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
}

/**
 * Formats a string as a title, replacing hyphens with spaces and capitalizing the first letter.
 */
export function formatTitle(value) {
  let spaced = value.split('-').join(' '); // Replace hyphens with spaces for display

  if (spaced.length === 0) {
    return '';
  }
  // Capitalize the first character for display.
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}


/**
 * Creates a star rating element with optional numeric rating.
 */
export function starsElement(rating, number) {
  let value = parseFloat(rating);
  let filled = parseInt(value);
  let wrapper = el('span', 'stars');

  // Accessibility label for screen readers
  wrapper.setAttribute('aria-label', value.toFixed(1) + ' out of 5 stars');

  // Loop through each star position to build the star elements.
  for (let star = 1; star <= 5; star++) {
    let className = star <= filled ? 'star star_on' : 'star';
    wrapper.appendChild(el('span', className, '★'));
  }

  if (number) {
    wrapper.appendChild(el('span', 'stars_number', value.toFixed(1)));
  }

  return wrapper;
}



/** ---- Modal panels ----  */

/**
 * Binds modal panel opening and closing to all data-dialog and data-close buttons on the page, as well as backdrop clicks.
 */
export function bindModalPanels() {
  // Open modal when data-dialog button is clicked
  document.addEventListener('click', (e) => {
    const dialogId = e.target.dataset.dialog;
    if (dialogId) {
      openModal(dialogId);
    }
  });

  // Close modal when data-close button is clicked
  document.addEventListener('click', (e) => {
    const closeId = e.target.dataset.close;
    if (closeId) {
      closeModal(closeId);
    }
  });

  // Close modal when clicking on the backdrop (outside the panel)
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
      const modalId = e.target.id;
      if (modalId) {
        closeModal(modalId);
      }
    }
  });
}

/**
 * Binds the cart badge to the provided shopping cart, updating it whenever the cart changes.
 */
export function bindCartBadge(cart) {
  let badge = document.querySelector('#cart_count');
  let update = () => {
    badge.textContent = cart.count();
  };

  cart.subscribe(update);
  update();
}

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

/**
 * Hides all views by adding the 'hidden' class.
 * Used to hide all views before showing the desired one.
 */
export function hideViews() {
  const views = document.querySelectorAll('.view');
  for (let view of views) {
    view.classList.add('hidden');
  }
}
