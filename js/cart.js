// Sepet yapısı
const cartOpen = document.querySelector("#cartOpen");
const cartClose = document.querySelector("#cartClose");
const cartOverlay = document.querySelector("#cartOverlay");
const cartPanel = document.querySelector("#cartPanel");

const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const navbarCartCount = document.querySelector("#navbarCartCount");
const cartCount = document.querySelector("#cartCount");
const cartChatBtn = document.querySelector("#chatBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function openCart() {
  if (!cartPanel || !cartOverlay) return;

  cartPanel.classList.add("active");
  cartOverlay.classList.add("active");

  if (cartChatBtn) {
    cartChatBtn.classList.add("hidden");
  }
}

function closeCart() {
  if (!cartPanel || !cartOverlay) return;

  cartPanel.classList.remove("active");
  cartOverlay.classList.remove("active");

  if (cartChatBtn) {
    cartChatBtn.classList.remove("hidden");
  }
}

if (cartOpen) {
  cartOpen.addEventListener("click", (e) => {
    e.preventDefault();
    openCart();
  });
}

if (cartClose) {
  cartClose.addEventListener("click", closeCart);
}

if (cartOverlay) {
  cartOverlay.addEventListener("click", closeCart);
}

function addToCart(productId, quantity = 1) {
  const selectedProduct = products.find((product) => {
    return product.id === productId;
  });

  if (!selectedProduct) return;

  const existingCartItem = cart.find((item) => {
    return item.id === productId;
  });

  if (existingCartItem) {
    existingCartItem.quantity += quantity;
  } else {
    cart.push({
      ...selectedProduct,
      quantity: quantity,
    });
  }

  saveCart();
  updateCart();
  openCart();
}

function updateCart() {
  updateCartCount();
  renderCartItems();
  updateCartTotal();
}

function updateCartCount() {
  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  if (navbarCartCount) {
    navbarCartCount.textContent = totalQuantity;
  }

  if (cartCount) {
    cartCount.textContent = `(${totalQuantity} öğe)`;
  }
}

function renderCartItems() {
  if (!cartItems) return;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart-message">Sepetiniz şu anda boş.</p>
    `;
    return;
  }

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;

    const cartItemHTML = `
      <div class="cart-item">
        <div class="cart-item-left">
          <img src="${item.image}" alt="${item.name}" class="cart-item-image">

          <div class="cart-item-info">
            <h3 class="cart-item-title">${item.name}</h3>
            <p class="cart-item-price">₺${item.price},00</p>

            <div class="cart-item-actions">
              <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
              <span class="cart-item-quantity">${item.quantity}</span>
              <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
            </div>
          </div>
        </div>

        <div class="cart-item-right">
          <button class="remove-cart-item" data-id="${item.id}">
            <i class="fa-solid fa-trash"></i>
          </button>

          <span class="cart-item-total">₺${itemTotal},00</span>
        </div>
      </div>
    `;

    cartItems.innerHTML += cartItemHTML;
  });

  setupCartActionButtons();
}

function updateCartTotal() {
  if (!cartTotal) return;

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  cartTotal.textContent = `₺${totalPrice},00`;
}

function setupCartActionButtons() {
  const increaseButtons = document.querySelectorAll(".increase-btn");
  const decreaseButtons = document.querySelectorAll(".decrease-btn");
  const removeButtons = document.querySelectorAll(".remove-cart-item");

  increaseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      increaseQuantity(productId);
    });
  });

  decreaseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      decreaseQuantity(productId);
    });
  });

  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      removeFromCart(productId);
    });
  });
}

function increaseQuantity(productId) {
  const cartItem = cart.find((item) => {
    return item.id === productId;
  });

  if (!cartItem) return;

  cartItem.quantity += 1;

  saveCart();
  updateCart();
}

function decreaseQuantity(productId) {
  const cartItem = cart.find((item) => {
    return item.id === productId;
  });

  if (!cartItem) return;

  if (cartItem.quantity > 1) {
    cartItem.quantity -= 1;
  } else {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => {
    return item.id !== productId;
  });

  saveCart();
  updateCart();
}

updateCart();