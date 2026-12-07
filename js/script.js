/* =========================================================
   SMIU Canteen Express — JavaScript & jQuery Application
   Covers Lab 08 (JS), Lab 09 & 11 (jQuery), and Lab 10 (Bootstrap)
   ========================================================= */

/* ---------- Data Layer: JavaScript Arrays with Realistic Photos (No PHP/Database) ---------- */
const menuItems = [
  {
    id: 1,
    name: "Student Chicken Biryani",
    category: "Meals",
    price: 320,
    description: "Aromatic basmati rice cooked with spiced chicken, served with raita.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Crispy Zinger Burger",
    category: "Meals",
    price: 380,
    description: "Crunchy chicken fillet with lettuce, cheese slice, and garlic mayo.",
    image: "images/zinger-burger.jpg"
  },
  {
    id: 3,
    name: "Chicken Mayo Roll",
    category: "Meals",
    price: 240,
    description: "Warm paratha wrapped around smoky chicken tikka and creamy sauce.",
    image: "https://images.unsplash.com/photo-1760888548893-bc2f7e09e972?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Aloo Samosa Plate (2 pcs)",
    category: "Snacks",
    price: 120,
    description: "Golden crispy samosas served hot with tamarind and mint chutney.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Loaded Masala Fries",
    category: "Snacks",
    price: 180,
    description: "Crispy potato fries tossed in chatpata spices with cheese drizzle.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Karak Doodh Patti Chai",
    category: "Beverages",
    price: 90,
    description: "Rich cardamom-infused milk tea brewed fresh every 20 minutes.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Fresh Mint Lemonade",
    category: "Beverages",
    price: 130,
    description: "Chilled lemon cooler blended with fresh mint leaves and black salt.",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Fudge Chocolate Brownie",
    category: "Desserts",
    price: 170,
    description: "Soft baked dark chocolate square topped with rich cocoa glaze.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
  }
];

let cartItems = [];
let activeCategory = "All";

/* ---------- Core JS Functions (Lab 08: parameters & return values) ---------- */

/**
 * Escapes HTML special characters to safely render user-entered text.
 * @param {string} value
 * @returns {string}
 */
function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Formats a numeric amount into Pakistani Rupees string.
 * @param {number} amount
 * @returns {string}
 */
function formatCurrency(amount) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

/**
 * Filters and sorts the menu array based on category, search text, and sort mode.
 * @param {string} category
 * @param {string} searchQuery
 * @param {string} sortOrder
 * @returns {Array}
 */
function getFilteredMenu(category, searchQuery, sortOrder) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = menuItems.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch =
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  if (sortOrder === "low-high") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sortOrder === "high-low") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
}

/**
 * Calculates subtotal, student discount, total quantity, and final payable total.
 * @param {Array} items
 * @returns {{ count: number, subtotal: number, discount: number, total: number }}
 */
function calculateCartSummary(items) {
  let count = 0;
  let subtotal = 0;

  for (const entry of items) {
    count += entry.quantity;
    subtotal += entry.price * entry.quantity;
  }

  const discount = subtotal >= 500 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal - discount;

  return { count, subtotal, discount, total };
}

/**
 * Validates checkout inputs without using alert().
 * Checks empty fields, valid email format, password length >= 6, and non-empty cart.
 * @param {string} name
 * @param {string} email
 * @param {string} password
 * @param {boolean} isConfirmed
 * @returns {string} Error message or empty string if valid
 */
function validateCheckoutForm(name, email, password, isConfirmed) {
  if (cartItems.length === 0) {
    return "Please add at least one item to your tray before placing an order.";
  }

  if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
    return "All student details (Full Name, SMIU Email, and PIN/Password) are required.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return "Please enter a valid email address (for example: student@smiu.edu.pk).";
  }

  if (password.length < 6) {
    return "Your Canteen PIN / Password must be at least 6 characters long.";
  }

  if (!isConfirmed) {
    return "Please tick the pickup confirmation checkbox before submitting.";
  }

  return "";
}

/* ---------- jQuery Document Ready Block (Labs 09 & 11) ---------- */
$(document).ready(function () {
  // 4+ distinct jQuery selector types demonstrated clearly:
  // 1) Tag selector: $("html") and $("footer")
  // 2) ID selector: $("#menu-grid"), $("#cart-items-list"), $("#featured-preview-img")
  // 3) Class selector: $(".filter-btn"), $(".menu-card")
  // 4) Attribute / Descendant selector: $("input[type='search']") and $("#menu-grid .btn-add-cart")

  const $menuGrid = $("#menu-grid");
  const $cartList = $("#cart-items-list");
  const $searchInput = $("input[type='search']");
  const $footerEl = $("footer");

  // Initialize featured dish preview in hero using .attr()
  updateFeaturedPreview(menuItems[0]);

  // Helper: Show live feedback alert using jQuery fadeIn() / fadeOut()
  function showStatusAlert(message, isError = false) {
    const $alert = $("#status-alert");
    $alert
      .removeClass("alert-success alert-danger")
      .addClass(isError ? "alert-danger" : "alert-success");
    $("#status-alert-message").text(message);
    $alert.stop(true, true).fadeIn(250);

    clearTimeout($alert.data("hideTimer"));
    const timer = setTimeout(() => {
      $alert.fadeOut(400);
    }, 3000);
    $alert.data("hideTimer", timer);
  }

  // Helper: Update hero preview card attributes with .attr()
  function updateFeaturedPreview(item) {
    $("#featured-preview-img")
      .attr("src", item.image)
      .attr("alt", `${item.name} preview image`);
    $("#featured-category-badge").text(item.category);
    $("#featured-price").text(formatCurrency(item.price));
    $("#featured-title").text(item.name);
    $("#featured-desc").text(item.description);
  }

  // Helper: Render menu cards into #menu-grid using .append() and .empty()
  function renderMenuGrid() {
    const query = $searchInput.val();
    const sortOrder = $("#price-sort-select").val();
    const itemsToDisplay = getFilteredMenu(activeCategory, query, sortOrder);

    $menuGrid.empty();
    $("#visible-items-count").text(itemsToDisplay.length);

    if (itemsToDisplay.length === 0) {
      $("#no-results-box").fadeIn(200);
      return;
    }

    $("#no-results-box").hide();

    itemsToDisplay.forEach((item) => {
      const cardHtml = `
        <div class="col">
          <div class="card h-100 shadow-sm menu-card" data-id="${item.id}">
            <img src="${item.image}" class="card-img-top menu-card-img" alt="${item.name}" />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start mb-1">
                <span class="badge text-bg-light border">${item.category}</span>
                <span class="fw-bold text-primary">${formatCurrency(item.price)}</span>
              </div>
              <h5 class="card-title h6 fw-bold mb-1">${item.name}</h5>
              <p class="card-text small text-body-secondary flex-grow-1">${item.description}</p>
              <button
                type="button"
                class="btn btn-primary btn-sm w-100 btn-add-cart mt-2"
                data-id="${item.id}"
              >
                <i class="bi bi-plus-circle me-1"></i> Add to Tray
              </button>
            </div>
          </div>
        </div>
      `;
      $menuGrid.append(cardHtml);
    });
  }

  // Helper: Render cart totals and enable/disable clear button with .prop()
  function refreshCartSummaryUI() {
    const summary = calculateCartSummary(cartItems);

    $("#cart-item-count").text(summary.count);
    $("#nav-cart-count").text(summary.count);
    $("#cart-subtotal").text(formatCurrency(summary.subtotal));
    $("#cart-discount").text(`- ${formatCurrency(summary.discount)}`);
    $("#cart-total").text(formatCurrency(summary.total));

    // Toggle disabled property on Clear button via .prop()
    $("#clear-cart-btn").prop("disabled", cartItems.length === 0);

    if (cartItems.length === 0) {
      $("#empty-cart-msg").fadeIn(200);
    } else {
      $("#empty-cart-msg").hide();
    }

    // jQuery .animate() effect on nav cart badge when count updates
    $("#nav-cart-count")
      .stop(true, true)
      .animate({ opacity: 0.4 }, 120)
      .animate({ opacity: 1 }, 180);
  }

  // Add item to cart and dynamically .append() or update row
  function addItemToCart(itemId) {
    const menuItem = menuItems.find((item) => item.id === itemId);
    if (!menuItem) return;

    const existing = cartItems.find((entry) => entry.id === itemId);
    if (existing) {
      existing.quantity += 1;
      const $row = $cartList.find(`li[data-id='${itemId}']`);
      $row.find(".item-qty-badge").text(`x${existing.quantity}`);
      $row.find(".item-line-price").text(formatCurrency(existing.price * existing.quantity));
    } else {
      cartItems.push({ ...menuItem, quantity: 1 });
      const rowHtml = `
        <li class="list-group-item d-flex justify-content-between align-items-center cart-item-row" data-id="${menuItem.id}">
          <div class="me-2">
            <div class="fw-semibold small">${menuItem.name}</div>
            <div class="text-body-secondary small">
              <span class="badge text-bg-secondary item-qty-badge">x1</span>
              <span class="ms-1 item-line-price">${formatCurrency(menuItem.price)}</span>
            </div>
          </div>
          <button
            type="button"
            class="btn btn-sm btn-outline-danger btn-remove-item"
            data-id="${menuItem.id}"
            aria-label="Remove ${menuItem.name}"
          >
            <i class="bi bi-trash"></i>
          </button>
        </li>
      `;
      $cartList.append(rowHtml);
    }

    refreshCartSummaryUI();
    showStatusAlert(`${menuItem.name} added to your tray.`);
  }

  // Initial render
  renderMenuGrid();
  refreshCartSummaryUI();

  /* ---------- Event Listeners (3+ event types: click, input, mouseover, change, submit) ---------- */

  // 1. CLICK event: Add item to tray (delegated selector)
  $menuGrid.on("click", ".btn-add-cart", function () {
    const itemId = Number($(this).data("id"));
    addItemToCart(itemId);
  });

  // 2. CLICK event: Remove single cart item dynamically using .remove()
  $cartList.on("click", ".btn-remove-item", function () {
    const itemId = Number($(this).data("id"));
    const removedItem = cartItems.find((entry) => entry.id === itemId);

    cartItems = cartItems.filter((entry) => entry.id !== itemId);
    $(this).closest("li").fadeOut(180, function () {
      $(this).remove();
    });

    refreshCartSummaryUI();
    if (removedItem) {
      showStatusAlert(`Removed ${removedItem.name} from tray.`, true);
    }
  });

  // 3. CLICK event: Clear entire cart using .remove()
  $("#clear-cart-btn").on("click", function () {
    cartItems = [];
    $cartList.children("li").remove();
    refreshCartSummaryUI();
    showStatusAlert("Your tray has been cleared.", true);
  });

  // 4. MOUSEOVER event: Preview hovered menu card inside hero featured card (.attr())
  $menuGrid.on("mouseover", ".menu-card", function () {
    const itemId = Number($(this).data("id"));
    const hoveredItem = menuItems.find((item) => item.id === itemId);
    if (hoveredItem) {
      updateFeaturedPreview(hoveredItem);
    }
  });

  // 5. INPUT event: Live search filter
  $searchInput.on("input", function () {
    renderMenuGrid();
  });

  // 6. CLICK event: Category filter buttons
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("btn-primary active").addClass("btn-outline-primary");
    $(this).removeClass("btn-outline-primary").addClass("btn-primary active");

    activeCategory = $(this).data("category");
    renderMenuGrid();
  });

  // 7. CHANGE event: Sort dropdown
  $("#price-sort-select").on("change", function () {
    renderMenuGrid();
  });

  // 8. CLICK event: SlideToggle Today's Combo Deals banner
  $("#toggle-specials-btn").on("click", function () {
    $("#specials-panel").slideToggle(300);
    // Demonstrate .attr() on link target/title
    $("#canteen-info-link").attr("title", "Jump to Student Checkout Form");
  });

  // 9. CLICK event: Close status alert manually
  $("#close-alert-btn").on("click", function () {
    $("#status-alert").fadeOut(200);
  });

  // 10. CLICK event: Dark Mode Toggle (Extra Feature)
  $("#theme-toggle-btn").on("click", function () {
    const currentTheme = $("html").attr("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    $("html").attr("data-bs-theme", nextTheme);
    $("#theme-toggle-text").text(nextTheme === "dark" ? "Light Mode" : "Dark Mode");
    $footerEl.toggleClass("border-secondary", nextTheme === "dark");
  });

  // 11. SUBMIT event: Checkout Form Validation (No alert(), clear on-page error)
  $("#checkout-form").on("submit", function (event) {
    event.preventDefault();

    const studentName = $("#student-name").val();
    const studentEmail = $("#student-email").val();
    const studentPassword = $("#student-password").val();
    const pickupWindow = $("#pickup-counter").val();
    const isConfirmed = $("#confirm-order-check").prop("checked");

    const validationError = validateCheckoutForm(
      studentName,
      studentEmail,
      studentPassword,
      isConfirmed
    );

    const $errorBox = $("#form-error-alert");

    if (validationError !== "") {
      $errorBox.text(validationError).fadeIn(200);
      return;
    }

    $errorBox.hide();

    // Build confirmation receipt inside Bootstrap Modal
    const summary = calculateCartSummary(cartItems);
    const itemsListHtml = cartItems
      .map(
        (item) =>
          `<li class="d-flex justify-content-between small mb-1">
            <span>${item.name} &times; ${item.quantity}</span>
            <strong>${formatCurrency(item.price * item.quantity)}</strong>
          </li>`
      )
      .join("");

    $("#receipt-modal-body").html(`
      <p class="mb-2">Thank you, <strong>${escapeHtml(studentName)}</strong> (${escapeHtml(studentEmail)})!</p>
      <p class="small text-body-secondary mb-3">
        Pickup Slot: <strong>${escapeHtml(pickupWindow)}</strong>
      </p>
      <ul class="list-unstyled border-top border-bottom py-2 mb-3">
        ${itemsListHtml}
      </ul>
      <div class="d-flex justify-content-between fw-bold fs-5">
        <span>Total Payable</span>
        <span class="text-success">${formatCurrency(summary.total)}</span>
      </div>
    `);

    const receiptModal = new bootstrap.Modal(document.getElementById("orderReceiptModal"));
    receiptModal.show();

    // Reset tray & form after successful order
    cartItems = [];
    $cartList.children("li").remove();
    refreshCartSummaryUI();
    $("#checkout-form")[0].reset();
    $("#confirm-order-check").prop("checked", false);
    showStatusAlert("Order placed successfully! Check your confirmation receipt.");
  });
});
