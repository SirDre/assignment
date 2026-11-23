/**
 * AG Store - Assignment 2
 *
 * The product catalogue supports loading, caching, filtering, and sorting of products.
 * It provides methods to query products by ID, category, rating, and price range.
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
 *
 * Author: Andre Gardiner
 */

// Product class represents a collection of products and provides utility methods for browsing and querying them.
export class Product {

    // Constructs a new Product instance with the given list of products.
    constructor(products) {
        this.products = products; // Store the full product list
    }

    // Returns the product with the given ID, or null if not found.
    byId(id) {
        for (let product of this.products) {
            if (product.id === id) {
                return product;
            }
        }
        return null;
    }

    // Returns an array of unique category names, sorted alphabetically.
    categories() {
        let names = [];

        // Collect each category name once
        for (let product of this.products) {
            if (names.indexOf(product.category) === -1) {
                names.push(product.category);
            }
        }

        // Sort the names alphabetically using a simple bubble sort.
        for (let i = 0; i < names.length; i++) {
            for (let j = i + 1; j < names.length; j++) {
                if (compareText(names[i], names[j]) > 0) {
                    let current = names[i];
                    names[i] = names[j];
                    names[j] = current;
                }
            }
        }
        return names;
    }

    // Returns a sample product for the given category, or null if none exists.
    sampleFor(category) {
        for (let product of this.products) {
            if (product.category === category) {
                return product;
            }
        }
        return null;
    }

    // Returns an object mapping each category to the number of products in that category.
    categoryCounts() {
        let counts = {};
        for (let product of this.products) {
            let category = product.category;
            counts[category] = (counts[category] || 0) + 1;
        }
        return counts;
    }

    // Returns the whole number of stars for a given rating.
    wholeStars(rating) {
        return rating - (rating % 1); 
    }

    // Returns an object mapping each whole-star rating to the number of products with that rating.
    ratingCounts() {
        let counts = {};
        for (let product of this.products) {
            let rating = this.wholeStars(product.rating);
            counts[rating] = (counts[rating] || 0) + 1;
        }
        return counts;
    }

    // Returns the average rating of all products, or 0 if there are no products.
    averageRating() {
        if (this.products.length === 0) {
            return 0;
        }
        let sum = 0;
        for (let product of this.products) {
            sum += product.rating || 0;
        }
        return sum / this.products.length;
    }

    // Returns the top-rated products, limited to the specified count.
    topRated(count) {
        return sortProducts(this.products, 'rating').slice(0, count);
    }


}

