/* =========================================
   U & U MART
   DEMO SHOPPING APPLICATION
========================================= */


/* =========================================
   1. CATEGORIES DATA
========================================= */

const categories = [
    {
        id: 1,
        name: "Plastic & Kitchenware",
        icon: "🍽️",
        count: "Kitchen Products"
    },
    {
        id: 2,
        name: "Clothing",
        icon: "👕",
        count: "Fashion Collection"
    },
    {
        id: 3,
        name: "Artificial Jewellery",
        icon: "💍",
        count: "Beauty Accessories"
    },
    {
        id: 4,
        name: "Hair Accessories",
        icon: "🎀",
        count: "Hair Collection"
    },
    {
        id: 5,
        name: "Beauty & Personal Care",
        icon: "🧴",
        count: "Daily Essentials"
    },
    {
        id: 6,
        name: "Kids Toys",
        icon: "🧸",
        count: "Kids Collection"
    },
    {
        id: 7,
        name: "Innerwear & Essentials",
        icon: "🧦",
        count: "Daily Wear"
    },
    {
        id: 8,
        name: "Household Essentials",
        icon: "🧹",
        count: "Home Collection"
    }
];


/* =========================================
   2. PRODUCTS DATA
========================================= */

const products = [
    {
        id: 1,
        name: "Plastic Dinner Set",
        category: "Plastic & Kitchenware",
        price: 850,
        image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=500"
    },
    {
        id: 2,
        name: "Fashion Shirt",
        category: "Clothing",
        price: 1200,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 3,
        name: "Fashion Jewellery",
        category: "Artificial Jewellery",
        price: 550,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
    },
    {
        id: 4,
        name: "Hair Accessories Set",
        category: "Hair Accessories",
        price: 250,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"
    },
    {
        id: 5,
        name: "Personal Care Set",
        category: "Beauty & Personal Care",
        price: 650,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: 6,
        name: "Kids Teddy Bear",
        category: "Kids Toys",
        price: 950,
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=500"
    },
    {
        id: 7,
        name: "Daily Essentials",
        category: "Innerwear & Essentials",
        price: 400,
        image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=500"
    },
    {
        id: 8,
        name: "Home Cleaning Set",
        category: "Household Essentials",
        price: 500,
        image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500"
    }
];


/* =========================================
   3. SHOPPING CART
========================================= */

let cart = [];


/* =========================================
   4. RENDER CATEGORIES
========================================= */

function renderCategories() {

    const container =
        document.getElementById("categoriesGrid");

    if (!container) return;

    container.innerHTML = categories.map(category => `

        <article
            class="category-card"
            onclick="filterCategory('${category.name}')"
            tabindex="0"
            role="button"
        >

            <div class="category-icon">
                ${category.icon}
            </div>

            <h3>${category.name}</h3>

            <p>${category.count}</p>

        </article>

    `).join("");

}


/* =========================================
   5. RENDER PRODUCTS
========================================= */

function renderProducts(list = products) {

    const container =
        document.getElementById("productsGrid");

    if (!container) return;

    if (list.length === 0) {

        container.innerHTML = `
            <p class="empty-message">
                No products found.
            </p>
        `;

        return;
    }

    container.innerHTML = list.map(product => `

        <article class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <h3>${product.name}</h3>

            <p>Rs. ${product.price.toLocaleString("en-PK")}</p>

            <button
                onclick="addToCart(${product.id})"
            >
                + Add to Cart
            </button>

        </article>

    `).join("");

}


/* =========================================
   6. FILTER CATEGORIES
========================================= */

function filterCategory(categoryName) {

    const filteredProducts = products.filter(product =>
        product.category === categoryName
    );

    renderProducts(filteredProducts);

    document.getElementById("products")
        ?.scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================
   7. SEARCH PRODUCTS
========================================= */

function searchProducts() {

    const searchInput =
        document.getElementById("searchInput");

    const query =
        searchInput.value.trim().toLowerCase();

    if (!query) {

        renderProducts();

        return;
    }

    const results = products.filter(product => {

        return (
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

    });

    renderProducts(results);

    document.getElementById("products")
        ?.scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================
   8. SEARCH ICON
========================================= */

function focusSearch() {

    const searchInput =
        document.getElementById("searchInput");

    searchInput?.focus();

    document.getElementById("searchInput")
        ?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

}


/* =========================================
   9. ADD TO CART
========================================= */

function addToCart(productId) {

    const product = products.find(item =>
        item.id === productId
    );

    if (!product) return;

    const existingItem = cart.find(item =>
        item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCartCount();

    alert(product.name + " added to cart!");

}


/* =========================================
   10. UPDATE CART COUNT
========================================= */

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartElement =
        document.getElementById("cart-count");

    if (cartElement) {
        cartElement.textContent = count;
    }

}


/* =========================================
   11. SHOW CART
========================================= */

function showCart() {
    const dialog = document.getElementById("cartDialog");

    renderCart();

    if (dialog && !dialog.open) {
        dialog.showModal();
    }
}

function closeCart() {
    const dialog = document.getElementById("cartDialog");

    if (dialog && dialog.open) {
        dialog.close();
    }
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started.</p>
            </div>
        `;

        cartTotal.textContent = "Rs. 0";
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rs. ${item.price} × ${item.quantity}</p>
                    <strong>Rs. ${subtotal}</strong>
                </div>

                <div class="cart-controls">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <button onclick="removeCartItem(${index})">Remove</button>
                </div>
            </div>
        `;
    }).join("");

    cartTotal.textContent = "Rs. " + total.toLocaleString("en-PK");
}

function changeQuantity(index, amount) {
    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCartCount();
    renderCart();
}

function removeCartItem(index) {
    if (!cart[index]) return;

    cart.splice(index, 1);

    updateCartCount();
    renderCart();
}

function checkoutDemo() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Checkout demo is ready! Real orders are not enabled yet.");

    closeCart();
}


/* =========================================
   12. DEMO NAVIGATION
========================================= */

function showOrders() {

    alert("My Orders - Coming Soon!");

}


function showProfile() {

    alert("My Profile - Coming Soon!");

}


function showAllCategories() {

    document.getElementById("categories")
        ?.scrollIntoView({
            behavior: "smooth"
        });

}


function showAllProducts() {

    renderProducts();

    document.getElementById("products")
        ?.scrollIntoView({
            behavior: "smooth"
        });

}


function scrollToProducts() {

    document.getElementById("products")
        ?.scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================
   13. INITIALIZE APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    renderCategories();

    renderProducts();

    updateCartCount();

    const searchInput =
        document.getElementById("searchInput");

    searchInput?.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchProducts();
        }

    });

    console.log(
        "U & U Mart Demo Application Started Successfully!"
    );

});
