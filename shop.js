// Load HTML components
async function loadComponent(containerId, fileName) {
  try {
    const response = await fetch(fileName);
    const html = await response.text();
    document.getElementById(containerId).innerHTML = html;
  } catch (error) {
    console.error(`Error loading ${fileName}:`, error);
  }
}

// Load all components on page load
document.addEventListener("DOMContentLoaded", function () {
  loadComponent("navbar-container", "shop-nav.html");
  loadComponent("banner-container", "shop-banner.html");
  loadComponent("products-container", "shop-products.html");
  loadComponent("reviews-container", "shop-reviews.html");
  loadComponent("contact-container", "shop-contact.html");
  loadComponent("footer-container", "shop-footer.html");
});

// Scroll to products section
function scrollToProducts() {
  const productsContainer = document.getElementById("products-container");
  if (productsContainer) {
    productsContainer.scrollIntoView({ behavior: "smooth" });
  }
}

// Filter products by category
function filterProducts(category) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));

  if (event && event.target) {
    event.target.classList.add("active");
  }

  const products = document.querySelectorAll(".product-card");
  products.forEach((product) => {
    if (category === "all" || product.dataset.category === category) {
      product.style.display = "block";
      setTimeout(() => product.classList.add("show"), 10);
    } else {
      product.style.display = "none";
    }
  });
}

// Add product to cart
function addToCart(productName, price) {
  const cartCountElement = document.querySelector(".cart-count");
  if (cartCountElement) {
    const currentCount = parseInt(cartCountElement.textContent) || 0;
    cartCountElement.textContent = currentCount + 1;
  }

  const formattedPrice = price.toLocaleString("vi-VN");
  alert(`✅ Đã thêm "${productName}" vào giỏ!\nGiá: ${formattedPrice}₫`);
}

// Handle form submission
function handleFormSubmit(event) {
  event.preventDefault();
  alert(
    "Cảm ơn bạn đã gửi tin nhắn! 💌\n\nChúng tôi sẽ liên hệ với bạn sớm nhất.",
  );

  if (event.target) {
    event.target.reset();
  }
}
