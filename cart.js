// ==================================
// U & U MART — SHOPPING CART SYSTEM
// ==================================

const CART_STORAGE_KEY = "uuMartCart";

const cartItemsContainer = document.getElementById("cartItems");
const emptyCartMessage = document.getElementById("emptyCart");

const subtotalElement = document.getElementById("subtotal");
const deliveryElement = document.getElementById("delivery");
const grandTotalElement = document.getElementById("grandTotal");
const cartCountElement = document.getElementById("cartCount");

const clearCartButton = document.getElementById("clearCartBtn");
const checkoutButton = document.getElementById("checkoutBtn");

let cart = [];

// Load cart safely
function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem(CART_STORAGE_KEY)
        );

        cart = Array.isArray(savedCart) ? savedCart : [];
    } catch (error) {
        cart = [];
    }

    // Keep only valid demo cart items
    cart = cart.filter(item =>
        item &&
        Number.isInteger(item.id) &&
        typeof item.name === "string" &&
        Number.isFinite(item.price) &&
        item.price >= 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );

    saveCart();
    renderCart();
}

// Save cart
function saveCart() {
    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
    );
}

// Currency formatter
function formatPrice(amount) {
    return "Rs. " + amount.toLocaleString("en-PK");
}

// Render cart products
function renderCart() {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        emptyCartMessage.hidden = false;
        cartItemsContainer.hidden = true;

        updateSummary();
        return;
    }

    emptyCartMessage.hidden = true;
    cartItemsContainer.hidden = false;

    cart.forEach(item => {
        const product = document.createElement("div");
        product.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image || "https://placehold.co/100";
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price);

        const controls = document.createElement("div");
        controls.className = "cart-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");
        decrease.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");
        increase.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            removeItem(item.id);
        });

        controls.append(decrease, quantity, increase, remove);
        info.append(name, price);
        product.append(image, info, controls);

        cartItemsContainer.appendChild(product);
    });

    updateSummary();
}

// Update quantity
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    renderCart();
}

// Remove product
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}

// Clear complete cart
function clearCart() {
    if (cart.length === 0) return;

    cart = [];

    saveCart();
    renderCart();
}

// Calculate totals
function updateSummary() {
    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // Demo delivery charge
    const delivery = cart.length > 0 ? 150 : 0;

    const grandTotal = subtotal + delivery;

    cartCountElement.textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "Item" : "Items"}`;

    subtotalElement.textContent = formatPrice(subtotal);
    deliveryElement.textContent = formatPrice(delivery);
    grandTotalElement.textContent = formatPrice(grandTotal);

    checkoutButton.disabled = cart.length === 0;
}

// Demo checkout
function checkoutDemo() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert(
        "U & U Mart Demo\n\n" +
        "Your cart is ready!\n" +
        "Real ordering and payment are not enabled."
    );
}

// Button events
clearCartButton.addEventListener("click", clearCart);
checkoutButton.addEventListener("click", checkoutDemo);

// Initialize
document.addEventListener("DOMContentLoaded", loadCart);
