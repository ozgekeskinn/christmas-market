// ödeme ekranı
const checkoutItems = document.querySelector("#checkoutItems");
const checkoutCount = document.querySelector("#checkoutCount");
const checkoutSubtotal = document.querySelector("#checkoutSubtotal");
const checkoutTotal = document.querySelector("#checkoutTotal");

const checkoutCart = JSON.parse(localStorage.getItem("cart")) || [];

function formatPrice(price) {
  return `₺${price},00`;
}

function getCheckoutTotalQuantity() {
  return checkoutCart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

function getCheckoutTotalPrice() {
  return checkoutCart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

function renderCheckoutItems() {
  if (!checkoutItems) return;

  checkoutItems.innerHTML = "";

  if (checkoutCart.length === 0) {
    checkoutItems.innerHTML = `
      <p class="checkout-empty-message">
        Sepetinizde ürün bulunmuyor.
      </p>
    `;

    if (checkoutCount) {
      checkoutCount.textContent = "(0 öğe)";
    }

    if (checkoutSubtotal) {
      checkoutSubtotal.textContent = formatPrice(0);
    }

    if (checkoutTotal) {
      checkoutTotal.textContent = formatPrice(0);
    }

    return;
  }

  checkoutCart.forEach((item) => {
    const checkoutItemHTML = `
      <div class="checkout-item">
        <div class="checkout-item-image-box">
          <img 
            src="${item.image}" 
            alt="${item.name}" 
            class="checkout-item-image"
          >

          <span class="checkout-item-quantity">
            ${item.quantity}
          </span>
        </div>

        <div class="checkout-item-info">
          <h3>${item.name}</h3>
          <p>Stok kodu: ${String(item.id).padStart(4, "0")}</p>
        </div>

        <div class="checkout-item-price">
          ${formatPrice(item.price * item.quantity)}
        </div>
      </div>
    `;

    checkoutItems.innerHTML += checkoutItemHTML;
  });

  const totalQuantity = getCheckoutTotalQuantity();
  const totalPrice = getCheckoutTotalPrice();

  if (checkoutCount) {
    checkoutCount.textContent = `(${totalQuantity} öğe)`;
  }

  if (checkoutSubtotal) {
    checkoutSubtotal.textContent = formatPrice(totalPrice);
  }

  if (checkoutTotal) {
    checkoutTotal.textContent = formatPrice(totalPrice);
  }
}

renderCheckoutItems();