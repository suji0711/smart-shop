const products = [
    { id: 1, name: "Shoes", price: 50 },
    { id: 2, name: "T-Shirt", price: 20 },
    { id: 3, name: "Watch", price: 100 }
];

// Load products
const productList = document.getElementById("product-list");

if (productList) {
    products.forEach(product => {
        productList.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

// Cart Logic
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

// Display Cart
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

if (cartItems) {
    let total = 0;

    cart.forEach(item => {
        total += item.price;

        cartItems.innerHTML += `
            <p>${item.name} - $${item.price}</p>
        `;
    });

    totalEl.textContent = total;
}

// Form Validation
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;

        if (name.length < 3) {
            document.getElementById("formMsg").textContent = "Name too short!";
            return;
        }

        document.getElementById("formMsg").textContent = "Form submitted successfully!";
    });
}