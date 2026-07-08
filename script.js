const products = [
    {
        id: 1,
        name: "HP Laptop",
        category: "Electronics",
        price: 65000,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
        id: 2,
        name: "Dell Laptop",
        category: "Electronics",
        price: 72000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=600"
    },
    {
        id: 3,
        name: "Apple iPhone",
        category: "Electronics",
        price: 79999,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Electronics",
        price: 14999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 5,
        name: "Bluetooth Headphones",
        category: "Electronics",
        price: 4999,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 6,
        name: "Nike Shoes",
        category: "Fashion",
        price: 5999,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 7,
        name: "Casual T-Shirt",
        category: "Fashion",
        price: 999,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 8,
        name: "Leather Handbag",
        category: "Fashion",
        price: 2999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 9,
        name: "Java Programming",
        category: "Books",
        price: 799,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
    },
    {
        id: 10,
        name: "Python Programming",
        category: "Books",
        price: 699,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600"
    },
    {
        id: 11,
        name: "Data Structures",
        category: "Books",
        price: 899,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600"
    },
    {
        id: 12,
        name: "Football",
        category: "Sports",
        price: 999,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600"
    },
    {
        id: 13,
        name: "Cricket Bat",
        category: "Sports",
        price: 2499,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1624880357913-a8539238245b?w=600"
    },
    {
        id: 14,
        name: "Yoga Mat",
        category: "Sports",
        price: 899,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600"
    },
    {
        id: 15,
        name: "Office Chair",
        category: "Furniture",
        price: 6999,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"
    },
    {
        id: 16,
        name: "Study Table",
        category: "Furniture",
        price: 8499,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"
    },
    {
        id: 17,
        name: "Coffee Mug",
        category: "Home",
        price: 399,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=600"
    },
    {
        id: 18,
        name: "LED Desk Lamp",
        category: "Home",
        price: 1499,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        id: 19,
        name: "Wall Clock",
        category: "Home",
        price: 899,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"
    },
    {
        id: 20,
        name: "Travel Backpack",
        category: "Fashion",
        price: 1999,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    }
];
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categoryButtons = document.querySelectorAll(".category-btn");
function displayProducts(productList) {
    productGrid.innerHTML = "";
    productList.forEach(product => {
        productGrid.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <div class="rating">
                    ⭐ ${product.rating}
                </div>
                <div class="price">
                    ₹${product.price.toLocaleString()}
                </div>
                <button
                    class="add-cart"
                    data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i>
                    Add to Cart
                </button>
            </div>
        </div>
        `;
    });
}
function searchProducts() {
    const keyword = searchInput.value.toLowerCase();
    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword)
    );
    displayProducts(filtered);
}
searchBtn.addEventListener("click", searchProducts);
searchInput.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        searchProducts();
    }
});
categoryButtons.forEach(button => {
    button.addEventListener("click", function () {
        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );
        this.classList.add("active");
        const category = this.dataset.category;
        if (category === "All") {
            displayProducts(products);
        }
        else {
            const filtered = products.filter(product =>
                product.category === category
            );
            displayProducts(filtered);
        }
    });
});
displayProducts(products);
let cart = [];
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
productGrid.addEventListener("click", function (e) {
    const button = e.target.closest(".add-cart");
    if (!button) return;
    const id = Number(button.dataset.id);
    const product = products.find(item => item.id === id);
    const existingProduct = cart.find(item => item.id === id);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    updateCartUI();
});
function updateCartUI() {
    cartItems.innerHTML = "";
    let totalPrice = 0;
    let totalQuantity = 0;
    if (cart.length === 0) {
        cartItems.innerHTML =
        `<p class="empty-cart">
            Your cart is empty.
        </p>`;
        cartTotal.textContent = "₹0";
        cartCount.textContent = "0";
        return;
    }
    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        totalQuantity += item.quantity;
        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-details">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString()}</p>
                <div class="quantity-controls">
                    <button
                        class="decrease-btn"
                        data-id="${item.id}">
                        -
                    </button>
                    <span>${item.quantity}</span>
                    <button
                        class="increase-btn"
                        data-id="${item.id}">
                        +
                    </button>
                </div>
            </div>
            <button
                class="remove-btn"
                data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        `;
    });
    cartTotal.textContent = `₹${totalPrice.toLocaleString()}`;
    cartCount.textContent = totalQuantity;
}
cartItems.addEventListener("click", function (e) {
    if (e.target.classList.contains("increase-btn")) {
        const id = Number(e.target.dataset.id);
        const item = cart.find(product => product.id === id);
        if (item) {
            item.quantity++;
        }
        updateCartUI();
    }
    if (e.target.classList.contains("decrease-btn")) {
        const id = Number(e.target.dataset.id);
        const item = cart.find(product => product.id === id);
        if (item) {
            item.quantity--;
            if (item.quantity <= 0) {
                cart = cart.filter(product => product.id !== id);
            }
        }
        updateCartUI();
    }
    if (e.target.closest(".remove-btn")) {
        const id = Number(
            e.target.closest(".remove-btn").dataset.id
        );
        cart = cart.filter(product => product.id !== id);
        updateCartUI();
    }
});
function saveCart() {
    localStorage.setItem("shopmartCart", JSON.stringify(cart));
}
function loadCart() {
    const savedCart = localStorage.getItem("shopmartCart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}
const originalUpdateCartUI = updateCartUI;
updateCartUI = function () {
    originalUpdateCartUI();
    saveCart();
};
const checkoutBtn = document.getElementById("checkoutBtn");
checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("🛒 Your cart is empty!");
        return;
    }
    const total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);
    alert(
        "🎉 Thank you for shopping with ShopMart!\n\n" +
        "Total Amount : ₹" +
        total.toLocaleString()
    );
    cart = [];
    updateCartUI();
});
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert(
        "✅ Thank you!\n\n" +
        "Your message has been sent successfully."
    );
    contactForm.reset();
});
window.addEventListener("DOMContentLoaded", function () {
    loadCart();
    displayProducts(products);
});
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        document.body.classList.add("scrolled");
    } else {
        document.body.classList.remove("scrolled");
    }
});
searchInput.addEventListener("input", function () {
    searchProducts();
});
document.addEventListener("keydown", function (event) {
    if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.focus();
    }
});
console.log("✅ ShopMart loaded successfully!");