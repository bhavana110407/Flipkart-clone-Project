// 🛍️ Mock cart data
let cart = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description: "High-quality sound with noise cancellation and deep bass.",
    price: 1499,
    quantity: 1,
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX679_.jpg"
  },
  {
    id: 2,
    name: "Smart Watch Series 6",
    description: "Track fitness, heart rate, and sleep with waterproof design.",
    price: 2999,
    quantity: 1,
    image: "https://m.media-amazon.com/images/I/61lnzTv2a0L._SX679_.jpg"
  },
  {
    id: 3,
    name: "Gaming Mouse RGB",
    description: "Ergonomic design with 7 programmable buttons and RGB lighting.",
    price: 899,
    quantity: 2,
    image: "https://m.media-amazon.com/images/I/61N6AiJ4LZL._SX679_.jpg"
  }
];

// Render cart items
function renderCart() {
  const cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = "";

  if (cart.length === 0) {
    cartDiv.innerHTML = `<p class="text-muted">Your cart is empty!</p>`;
    document.getElementById("cart-summary").classList.add("d-none");
    return;
  }

  document.getElementById("cart-summary").classList.remove("d-none");

  cart.forEach(item => {
    const card = document.createElement("div");
    card.className = "card mb-3 p-3";
    card.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <img src="${item.image}" alt="${item.name}" class="product-img me-3" />
          <div>
            <h5>${item.name}</h5>
            <p class="text-muted mb-1">${item.description}</p>
            <p class="fw-bold mb-0">₹${item.price}</p>
          </div>
        </div>
        <div class="d-flex align-items-center">
          <input type="number" class="form-control form-control-sm me-3 quantity-input" min="1" value="${item.quantity}" data-id="${item.id}">
          <button class="btn btn-danger btn-sm remove-btn" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
    cartDiv.appendChild(card);
  });

  attachEventListeners();
  updateTotal();
}

// Update total price
function updateTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("total-price").textContent = total;
}

// Handle quantity changes & remove buttons
function attachEventListeners() {
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", e => {
      const id = parseInt(e.target.dataset.id);
      const qty = parseInt(e.target.value);
      const product = cart.find(p => p.id === id);
      if (product) product.quantity = qty > 0 ? qty : 1;
      updateTotal();
    });
  });

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = parseInt(e.target.dataset.id);
      cart = cart.filter(p => p.id !== id);
      renderCart();
    });
  });
}

// Proceed to checkout
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  document.getElementById("cart-section").classList.add("d-none");
  document.getElementById("shipping-section").classList.remove("d-none");
});

// Submit shipping form
document.getElementById("shipping-form").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("shipping-section").classList.add("d-none");
  document.getElementById("payment-section").classList.remove("d-none");
});

// Mock payment
document.getElementById("pay-btn").addEventListener("click", () => {
  document.getElementById("payment-section").classList.add("d-none");
  document.getElementById("confirmation").classList.remove("d-none");
});

// Initialize cart on page load
renderCart();
