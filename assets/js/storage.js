/**
 * AG Store - Assignment 2
 *
 * Provides functions to safely read, write, and remove JSON data from localStorage.
 * Provides a consistent API for interacting with localStorage.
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
 *     - Ch 10 "Web Storage API" - localStorage.setItem(), getItem(), removeItem() 
 *              JSON.stringify() / JSON.parse() 
 *
 * Author: Andre Gardiner
 */

// API endpoint for fetching the product catalogue.
export const API_URL = 'https://dummyjson.com/products?limit=100'; // import catalogue from '../data/data-minifed.json' with { type: 'json' };
export const STORAGE_KEY_CATALOGUE = 'ag_store_catalogue';
export const STORAGE_KEY_CART = 'ag_store_cart';

// Reads a JSON value from localStorage. Returns null if the key is not found or parsing fails.
export function readJson(key) {
  try {
    // Ch 10 getItem() - returns null when the key is not present.
    const data = window.localStorage.getItem(key);
    if (data === null) {
      return null;
    }
    
    console.log('Read "' + key + '" from localStorage: ' + data);
    return JSON.parse(data);
  } catch (e) {
    console.log('Could not read "' + key + '" from localStorage.', e);
    return null;
  }
}

/**
 * Stores a value as a JSON string. Returns true if successful, false otherwise.
 */
export function writeJson(key, value) {
  try {
    // Ch 10 setItem() - set value to a JSON string and store it in localStorage.
    window.localStorage.setItem(key, JSON.stringify(value));
    console.log('Write "' + key + '" to localStorage: ' + JSON.stringify(value));
    return true;
  } catch (e) {
    console.log('Could not write "' + key + '" to localStorage.', e);
    return false;
  }
}

/**
 * Deletes a stored value. Does not return anything.
 */
export function removeItem(key) {
  try { 
    // Ch 10 removeItem() - remove the item from localStorage.
    window.localStorage.removeItem(key); // Remove the item from local storage.
    console.log('Removed "' + key + '" from localStorage.');
  } catch (e) {
    console.log('Could not remove "' + key + '" from localStorage.', e);
  }
}