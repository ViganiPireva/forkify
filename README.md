# forkify 🍴

A recipe application that lets you search over 1,000,000 recipes, adjust servings, bookmark your favorites, and upload your own recipes. Built with vanilla JavaScript using the MVC architecture and the publisher–subscriber pattern.

## Features

- **🔍 Search** — search the Forkify database of 1,000,000+ recipes by keyword or ingredient.
- **📄 Pagination** — results are paginated with conditional Prev/Next buttons.
- **➕➖ Adjustable servings** — scale ingredient quantities up or down; the recipe view updates in place via a DOM-diffing algorithm (no flicker, image stays put).
- **🔖 Bookmarks** — bookmark recipes and have them persist across sessions using `localStorage`.
- **📤 Recipe upload** — add your own recipes through a modal form; uploaded recipes are tied to your API key and auto-bookmarked.

## Tech stack

- **Vanilla JavaScript (ES6+)** — modules, async/await, classes
- **MVC architecture** — clear separation of model, views, and controller
- **Publisher–subscriber pattern** — views expose `addHandler…` methods that the controller subscribes to in an `init()` function
- **[Parcel](https://parceljs.org/)** — zero-config bundler and dev server
- **SASS** — styling
- **[Forkify API v2](https://forkify-api.jonas.io/v2)** — recipe data
- **[fracty](https://www.npmjs.com/package/fracty)** — converts decimal quantities to fractions (e.g. `0.5` → `1/2`); a Parcel 2 strict-mode-compatible drop-in for the original `fractional` library

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add your API key**
   Generate a personal API key from the [Forkify API docs](https://forkify-api.jonas.io/v2) ("Get your own API key"), then paste it into `src/js/config.js`:
   ```js
   export const KEY = 'your-api-key-here';
   ```
   > Searching and loading recipes work without a key, but uploading your own recipes requires one.

3. **Start the dev server**
   ```bash
   npm start
   ```
   The app runs at [http://localhost:1234](http://localhost:1234).

4. **Build for production**
   ```bash
   npm run build
   ```

## Credit

This project is built on the Section 18 ("forkify") starter from **Jonas Schmedtmann's** [_The Complete JavaScript Course_](https://www.udemy.com/course/the-complete-javascript-course/). The starter HTML, SASS, and assets are his; this repository implements the application logic.
