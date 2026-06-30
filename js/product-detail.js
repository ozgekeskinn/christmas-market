// ================= PRODUCT DETAIL PAGE =================

// HTML alanlarını seçiyoruz
const detailContainer = document.querySelector(".product-detail-container");

const detailImage = document.querySelector("#detailImage");
const detailName = document.querySelector("#detailName");
const detailBreadcrumbName = document.querySelector("#detailBreadcrumbName");
const detailCategoryLink = document.querySelector("#detailCategoryLink");
const detailStockCode = document.querySelector("#detailStockCode");
const detailPriceArea = document.querySelector("#detailPriceArea");
const detailDescription = document.querySelector("#detailDescription");
const detailInfoText = document.querySelector("#detailInfoText");

const detailQuantity = document.querySelector("#detailQuantity");
const detailIncreaseBtn = document.querySelector("#detailIncreaseBtn");
const detailDecreaseBtn = document.querySelector("#detailDecreaseBtn");
const detailAddToCartBtn = document.querySelector("#detailAddToCartBtn");

const relatedProductsContainer = document.querySelector("#relatedProductsContainer");

const prevProductLink = document.querySelector("#prevProductLink");
const nextProductLink = document.querySelector("#nextProductLink");

// URL'deki id değerini okuyoruz
const urlParams = new URLSearchParams(window.location.search);
const selectedProductId = Number(urlParams.get("id"));

// products array içinden tıklanan ürünü buluyoruz
const selectedProduct = products.find((product) => {
  return product.id === selectedProductId;
});

let detailProductQuantity = 1;

// Para formatı
function formatPrice(price) {
  return `₺${price},00`;
}

// Ürün bulunamazsa
function showProductNotFound() {
  if (!detailContainer) return;

  detailContainer.innerHTML = `
    <div class="product-not-found">
      <h2>Ürün bulunamadı.</h2>
      <p>Aradığınız ürün kaldırılmış veya geçersiz bir bağlantı kullanılmış olabilir.</p>
      <a href="products.html?category=all">Ürünlere geri dön</a>
    </div>
  `;
}

// Ana ürün bilgilerini sayfaya bas
function renderProductDetail() {
  if (!selectedProduct) {
    showProductNotFound();
    return;
  }

  if (detailImage) {
    detailImage.src = selectedProduct.image;
    detailImage.alt = selectedProduct.name;
  }

  if (detailName) {
    detailName.textContent = selectedProduct.name;
  }

  if (detailBreadcrumbName) {
    detailBreadcrumbName.textContent = selectedProduct.name;
  }

  if (detailCategoryLink) {
    detailCategoryLink.textContent = selectedProduct.category;
    detailCategoryLink.href = `products.html?category=${selectedProduct.categorySlug}`;
  }

  if (detailStockCode) {
    detailStockCode.textContent = `Stok kodu: ${String(selectedProduct.id).padStart(4, "0")}`;
  }

  if (detailDescription) {
    detailDescription.textContent =
      selectedProduct.description ||
      "Bu ürün, yılbaşı ruhunu evinize taşıyan özel koleksiyon parçalarından biridir.";
  }

  if (detailInfoText) {
    detailInfoText.textContent =
      selectedProduct.description ||
      "Bu ürün hakkında boyut, malzeme, kullanım ve bakım bilgileri bu alanda yer alır.";
  }

  if (detailPriceArea) {
    if (selectedProduct.oldPrice) {
      detailPriceArea.innerHTML = `
        <span class="product-detail-old-price">${formatPrice(selectedProduct.oldPrice)}</span>
        <span class="product-detail-price">${formatPrice(selectedProduct.price)}</span>
      `;
    } else {
      detailPriceArea.innerHTML = `
        <span class="product-detail-price">${formatPrice(selectedProduct.price)}</span>
      `;
    }
  }
}

// Adet bilgisini güncelle
function updateDetailQuantity() {
  if (detailQuantity) {
    detailQuantity.textContent = detailProductQuantity;
  }
}

// Adet artır
if (detailIncreaseBtn) {
  detailIncreaseBtn.addEventListener("click", () => {
    detailProductQuantity += 1;
    updateDetailQuantity();
  });
}

// Adet azalt
if (detailDecreaseBtn) {
  detailDecreaseBtn.addEventListener("click", () => {
    if (detailProductQuantity > 1) {
      detailProductQuantity -= 1;
      updateDetailQuantity();
    }
  });
}

// Benzer ürünleri getir
function getRelatedProducts() {
  if (!selectedProduct) return [];

  return products
    .filter((product) => {
      return (
        product.categorySlug === selectedProduct.categorySlug &&
        product.id !== selectedProduct.id
      );
    })
    .slice(0, 4);
}

// Benzer ürünleri bas
function renderRelatedProducts() {
  if (!relatedProductsContainer || !selectedProduct) return;

  const relatedProducts = getRelatedProducts();

  relatedProductsContainer.innerHTML = "";

  if (relatedProducts.length === 0) {
    relatedProductsContainer.innerHTML = `
      <p class="related-empty-message">Benzer ürün bulunamadı.</p>
    `;
    return;
  }

  relatedProducts.forEach((product) => {
    const relatedProductCard = `
      <article class="related-product-card">
        <a href="product-detail.html?id=${product.id}" class="related-product-link">
          <div class="related-product-image-box">
            ${product.badge ? `<span class="related-product-badge">${product.badge}</span>` : ""}

            <img
              src="${product.image}"
              alt="${product.name}"
              class="related-product-image"
            />
          </div>

          <h3 class="related-product-title">${product.name}</h3>

          <div class="related-price-area">
            ${
              product.oldPrice
                ? `<span class="related-old-price">${formatPrice(product.oldPrice)}</span>`
                : ""
            }
            <span class="related-product-price">${formatPrice(product.price)}</span>
          </div>
        </a>
      </article>
    `;

    relatedProductsContainer.innerHTML += relatedProductCard;
  });
}

// Önceki / ileri ürün linkleri
function setupProductNavigation() {
  if (!selectedProduct) return;

  const currentIndex = products.findIndex((product) => {
    return product.id === selectedProduct.id;
  });

  const previousProduct = products[currentIndex - 1];
  const nextProduct = products[currentIndex + 1];

  if (prevProductLink) {
    if (previousProduct) {
      prevProductLink.href = `product-detail.html?id=${previousProduct.id}`;
    } else {
      prevProductLink.style.opacity = "0.4";
      prevProductLink.style.pointerEvents = "none";
    }
  }

  if (nextProductLink) {
    if (nextProduct) {
      nextProductLink.href = `product-detail.html?id=${nextProduct.id}`;
    } else {
      nextProductLink.style.opacity = "0.4";
      nextProductLink.style.pointerEvents = "none";
    }
  }
}

// Ürün bilgi accordion
function setupProductInfoAccordion() {
  const infoHeaders = document.querySelectorAll(".product-info-header");

  if (infoHeaders.length === 0) return;

  infoHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const clickedItem = header.closest(".product-info-item");
      const allItems = document.querySelectorAll(".product-info-item");

      if (!clickedItem) return;

      allItems.forEach((item) => {
        if (item !== clickedItem) {
          item.classList.remove("active");

          const icon = item.querySelector(".product-info-header i");
          if (icon) {
            icon.classList.remove("fa-minus");
            icon.classList.add("fa-plus");
          }
        }
      });

      clickedItem.classList.toggle("active");

      const clickedIcon = header.querySelector("i");

      if (clickedIcon) {
        clickedIcon.classList.toggle("fa-plus");
        clickedIcon.classList.toggle("fa-minus");
      }
    });
  });
}

// Detay sayfasındaki sepete ekle butonu
if (detailAddToCartBtn) {
  detailAddToCartBtn.addEventListener("click", () => {
    if (!selectedProduct) return;
    // Detay sayfasındaki sepete ekle butonu
    addToCart(selectedProduct.id, detailProductQuantity);
  });
}

// Sayfa yüklenince çalışacak fonksiyonlar
renderProductDetail();
renderRelatedProducts();
setupProductNavigation();
setupProductInfoAccordion();
updateDetailQuantity();