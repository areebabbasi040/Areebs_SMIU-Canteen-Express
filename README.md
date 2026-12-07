# SMIU Canteen Express

An interactive, responsive canteen ordering web application built for **Web Engineering Labs 08, 09, 10, and 11** using **HTML5**, **CSS3**, **Bootstrap 5.3.3**, **JavaScript (ES6)**, and **jQuery 3.7.1**.

## Project Structure

```text
lab task/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── zinger-burger.jpg
└── js/
    └── script.js
```

## Features & Lab Requirements

### 1. Bootstrap 5.3.3 Layout (Lab 10)
- Loaded Bootstrap `5.3.3` via CDN with `css/style.css` linked immediately after it.
- Collapsible responsive navbar (`navbar-expand-lg`) for mobile, tablet, and desktop screens.
- Hero section with a live featured dish preview card, responsive 2-column menu and tray layout, and footer.
- Includes both a **Bootstrap Alert** (`#status-alert`) and a **Bootstrap Modal** (`#orderReceiptModal`) for order confirmation receipts.

### 2. JavaScript Functionality (Lab 08)
- Uses `let` and `const` properly across all scripts.
- Custom functions with parameters and return values:
  - `escapeHtml(value)`
  - `formatCurrency(amount)`
  - `getFilteredMenu(category, searchQuery, sortOrder)`
  - `calculateCartSummary(items)`
  - `validateCheckoutForm(name, email, password, isConfirmed)`
- Multiple DOM events handled: `click`, `input`, `mouseover`, `change`, and `submit`.
- **On-page Form Validation** (`#checkout-form`): validates non-empty tray and student fields, valid email format, password length of at least 6 characters, and confirmation checkbox without using `alert()`, stopping submission on errors.

### 3. jQuery Effects & DOM Manipulation (Labs 09 & 11)
- Wrapped inside `$(document).ready(...)`.
- Uses 4+ selector types: tag (`$("html")`, `$("footer")`), ID (`$("#menu-grid")`, `$("#cart-items-list")`), class (`$(".filter-btn")`, `$(".menu-card")`), and attribute/descendant (`$("input[type='search']")`).
- Updates element attributes and properties with `.attr()` (preview image `src`/`alt`, theme attribute, link `title`) and `.prop()` (`disabled` state on Clear button, checkbox state).
- Dynamically adds and removes tray items using `.append()` and `.remove()`.
- Uses `.fadeIn()`, `.fadeOut()`, `.slideToggle()` (`#specials-panel`), and `.animate()` (nav cart badge pulse).

### 4. Extra Features
- Real-time menu search (`#menu-search-input`) and category filtering (`All`, `Meals`, `Snacks`, `Beverages`, `Desserts`).
- Price sorting (`Featured`, `Low to High`, `High to Low`).
- Automatic 5% student discount on orders of Rs. 500 or more.
- Dark Mode toggle (`#theme-toggle-btn`).

## How to Run & Test
1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox), or serve the folder locally:
   ```bash
   python -m http.server 8000
   ```
2. Open Browser DevTools (`F12`) and verify responsive layout at `360px` (mobile), `768px` (tablet), and `1200px` (desktop).
3. Menu items and cart state are stored entirely in JavaScript arrays (`menuItems` and `cartItems`) with no PHP or database required.
