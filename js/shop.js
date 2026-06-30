const productsContainer = document.querySelector("#productsContainer");
const productPageTitle = document.querySelector("#productsPageTitle");

// URL'deki ?category=... değerini okur
const urlParams = new URLSearchParams(window.location.search);
const selectedCategorySlug = urlParams.get("category");

// kategori başlığı bul
function getCategoryTitle(categorySlug){
    if(!categorySlug || categorySlug === "all"){
        return "Tüm Ürünler";
    }
    
    const selectedCategory = categories.find((category) => {
        return category.slug === categorySlug;
    });

    return selectedCategory ? selectedCategory.name : "tüm ürünler";
}

// URL'den gelen kategoriye göre ürün filtrele
function getFilteredProducts(categorySlug){
    if(!categorySlug || categorySlug === "all"){
        return products;
    }

    return products.filter((product) => {
        return product.categorySlug === categorySlug;
    });
}

function renderProducts(productList,title) {
  if (!productsContainer) return;

  productsContainer.innerHTML = "";
  if (productPageTitle) {
    productPageTitle.textContent = title;
  }

  productList.forEach((product) => {
    const productCard = `
      <article class="product-card ${product.hoverImage ? "has-hover-image" : ""}" data-id="${product.id}">

        <a href="product-detail.html?id=${product.id}" class="product-detail-link">
          <div class="product-image-box">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}

            <img 
              src="${product.image}" 
              alt="${product.name}" 
              class="product-image product-main-image"
            >

            ${
              product.hoverImage
                ? `<img 
                    src="${product.hoverImage}" 
                    alt="${product.name}" 
                    class="product-image product-hover-image"
                  >`
                : ""
            }
          </div>
        </a>

          <div class="product-content">
            <a href="product-detail.html?id=${product.id}" class="product-title-link">
              <h3 class="product-title">${product.name}</h3>
            </a>

          <div class="product-price-area">
              ${
                product.oldPrice
                  ? `<span class="product-old-price">₺${product.oldPrice},00</span>`
                  : ""
              }
              <span class="product-price">₺${product.price},00</span>
            </div>

            <button class="add-to-cart-btn" data-id="${product.id}">
              Sepete Ekle
            </button>
          </div>
      </article>
    `;

    productsContainer.innerHTML += productCard;
  });
}

function setupAddToCartButtons() {
  if (!productsContainer) return;

  productsContainer.addEventListener("click", (e) => {
    const button = e.target.closest(".add-to-cart-btn");
    if (!button) return;

    e.preventDefault();
    e.stopPropagation();

    const productId = Number(button.dataset.id);
    addToCart(productId);
  });
}

const pageTitle = getCategoryTitle(selectedCategorySlug);
const filteredProducts = getFilteredProducts(selectedCategorySlug);

renderProducts(filteredProducts, pageTitle);
setupAddToCartButtons();