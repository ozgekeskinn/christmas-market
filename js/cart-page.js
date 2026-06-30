// cart page

const cartPageItems = document.querySelector("#cartPageItems");
const cartPageSubtotal = document.querySelector("#cartPageSubtotal");
const cartPageTotal = document.querySelector("#cartPageTotal");
const navbarCartCount = document.querySelector("#navbarCartCount");

let cartPageCart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCartPageCart() {
  localStorage.setItem("cart", JSON.stringify(cartPageCart));
}

function formatPrice(price) {
  return `₺${price},00`;
}

function getCartPageTotalQuantity() {
  return cartPageCart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

function getCartPageTotalPrice() {
  return cartPageCart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

function updateCartPageSummary() {
  const totalPrice = getCartPageTotalPrice();
  const totalQuantity = getCartPageTotalQuantity();

  if (cartPageSubtotal) {
    cartPageSubtotal.textContent = formatPrice(totalPrice);
  }

  if (cartPageTotal) {
    cartPageTotal.textContent = formatPrice(totalPrice);
  }

  if (navbarCartCount) {
    navbarCartCount.textContent = totalQuantity;
  }
}

function renderCartPageItems() {
  if (!cartPageItems) return;

  cartPageItems.innerHTML = "";

  if (cartPageCart.length === 0) {
    cartPageItems.innerHTML = `
      <div class="cart-page-empty">
        <p>Sepetiniz şu anda boş.</p>
        <a href="products.html?category=all">Alışverişe devam et</a>
      </div>
    `;

    updateCartPageSummary();
    return;
  }

  cartPageCart.forEach((item) => {
    const itemHTML = `
      <div class="cart-page-item">
        <img src="${item.image}" alt="${item.name}" class="cart-page-item-image">

        <div class="cart-page-item-info">
          <h3>${item.name}</h3>
          <p>${formatPrice(item.price)}</p>
        </div>

        <div class="cart-page-quantity-box">
          <button type="button" class="cart-page-quantity-btn cart-page-decrease" data-id="${item.id}">
            −
          </button>

          <span>${item.quantity}</span>

          <button type="button" class="cart-page-quantity-btn cart-page-increase" data-id="${item.id}">
            +
          </button>
        </div>

        <div class="cart-page-item-total">
          ${formatPrice(item.price * item.quantity)}
        </div>

        <button type="button" class="cart-page-remove" data-id="${item.id}" aria-label="Ürünü sil">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `;

    cartPageItems.innerHTML += itemHTML;
  });

  setupCartPageButtons();
  updateCartPageSummary();
}

function setupCartPageButtons() {
  const increaseButtons = document.querySelectorAll(".cart-page-increase");
  const decreaseButtons = document.querySelectorAll(".cart-page-decrease");
  const removeButtons = document.querySelectorAll(".cart-page-remove");

  increaseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      increaseCartPageQuantity(productId);
    });
  });

  decreaseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      decreaseCartPageQuantity(productId);
    });
  });

  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      removeCartPageItem(productId);
    });
  });
}

function increaseCartPageQuantity(productId) {
  const cartItem = cartPageCart.find((item) => {
    return item.id === productId;
  });

  if (!cartItem) return;

  cartItem.quantity += 1;

  saveCartPageCart();
  renderCartPageItems();
}

function decreaseCartPageQuantity(productId) {
  const cartItem = cartPageCart.find((item) => {
    return item.id === productId;
  });

  if (!cartItem) return;

  if (cartItem.quantity > 1) {
    cartItem.quantity -= 1;
  } else {
    removeCartPageItem(productId);
    return;
  }

  saveCartPageCart();
  renderCartPageItems();
}

function removeCartPageItem(productId) {
  cartPageCart = cartPageCart.filter((item) => {
    return item.id !== productId;
  });

  saveCartPageCart();
  renderCartPageItems();
}

renderCartPageItems();

const promoToggle = document.querySelector("#promoToggle");
const promoForm = document.querySelector("#promoForm");

const noteToggle = document.querySelector("#noteToggle");
const noteForm = document.querySelector("#noteForm");

if (promoToggle && promoForm) {
  promoToggle.addEventListener("click", () => {
    promoForm.classList.toggle("hidden");
  });
}

if (noteToggle && noteForm) {
  noteToggle.addEventListener("click", () => {
    noteForm.classList.toggle("hidden");
  });
}