// =================================
// U & U MART — PRODUCT DETAILS JS
// =================================

// Demo product data
const productCatalog = [
    {
        id: 1,
        name: "Premium Plastic Kitchen Set",
        category: "Kitchenware",
        price: 850,
        image: "https://placehold.co/600x600/f0f5f0/087443?text=Kitchen+Set",
        description: "A useful plastic kitchen set for everyday household needs."
    },
    {
        id: 2,
        name: "Artificial Jewellery Set",
        category: "Artificial Jewellery",
        price: 1200,
        image: "https://placehold.co/600x600/f0f5f0/087443?text=Jewellery",
        description: "A stylish artificial jewellery set for special occasions."
    },
    {
        id: 3,
        name: "Kids Toy Collection",
        category: "Toys",
        price: 650,
        image: "https://placehold.co/600x600/f0f5f0/087443?text=Kids+Toys",
        description: "Fun toy collection for children's playtime."
    },
    {
        id: 4,
        name: "Hair Accessories Pack",
        category: "Hair Accessories",
        price: 350,
        image: "https://placehold.co/600x600/f0f5f0/087443?text=Hair+Accessories",
        description: "Beautiful hair clips, bows and pony accessories."
    },
    {
        id: 5,
        name: "Personal Care Shampoo",
        category: "Personal Care",
        price: 480,
        image: "https://placehold.co/600x600/f0f5f0/087443?text=Shampoo",
        description: "A sample personal care product for the demo store."
    }
];

// Quantity
let detailQuantity = 1;

// Read product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

// Find selected product
const selectedProduct = productCatalog.find(
    product => product.id === productId
);

// Load product details
function loadProductDetails() {
    if (!selectedProduct) {
        document.querySelector(".product-details").innerHTML = `
            <div class="cart-empty">
                <h2>Product Not Found</h2>
                <p>Please return to the home page.</p>
                <a href="index.html">Go Home</a>
            </div>
        `;
        return;
    }

    document.getElementById("detailName").textContent =
        selectedProduct.name;

    document.getElementById("detailCategory").textContent =
        selectedProduct.category;

    document.getElementById("detailPrice").textContent =
        "Rs. " + selectedProduct.price.toLocaleString("en-PK");

    document.getElementById("detailImage").src =
        selectedProduct.image;

    document.getElementById("detailDescription").textContent =
        selectedProduct.description;

    document.getElementById("detailQuantity").textContent =
        detailQuantity;
}

// Change quantity
function changeDetailQuantity(amount) {
    detailQuantity += amount;

    if (detailQuantity < 1) {
        detailQuantity = 1;
    }

    document.getElementById("detailQuantity").textContent =
        detailQuantity;
}

// Add selected product to cart (demo)
function addDetailToCart() {
    if (!selectedProduct) return;

    // Read existing demo cart, if available
    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem("uuMartCart")) || [];
        if (!Array.isArray(cart)) cart = [];
    } catch {
        cart = [];
    }

    const existingItem = cart.find(
        item => item.id === selectedProduct.id
    );

    if (existingItem) {
        existingItem.quantity += detailQuantity;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: detailQuantity
        });
    }

    localStorage.setItem("uuMartCart", JSON.stringify(cart));

    alert("Product added to your demo cart!");

    detailQuantity = 1;
    document.getElementById("detailQuantity").textContent = "1";
}

// Start
document.addEventListener("DOMContentLoaded", loadProductDetails);
