// Load images from localStorage on page load
document.addEventListener("DOMContentLoaded", function () {
  loadImagesFromStorage();
});

// Function to load images from localStorage
function loadImagesFromStorage() {
  // Logo image
  const logoImage = localStorage.getItem("logoImage");
  if (logoImage) {
    document.getElementById("logo-image").src = logoImage;
  }

  // Hero image
  const heroImage = localStorage.getItem("heroImage");
  if (heroImage) {
    document.querySelector(".hero-image img").src = heroImage;
  }

  // Category images
  const categories = [
    "homedecor",
    "wallwatches",
    "photoframes",
    "godstatue",
    "corporate",
    "birthday",
    "wedding",
    "grocery",
    "anniversary",
    "seasonablegift",
    "wallart",
    "valentinegift",
  ];
  categories.forEach((cat) => {
    const catImage = localStorage.getItem(cat + "Image");
    if (catImage) {
      const imgElement = document.querySelector(
        `img[alt*="${cat.charAt(0).toUpperCase() + cat.slice(1)}"]`
      );
      if (imgElement) {
        imgElement.src = catImage;
      }
    }
  });

  // Product images - load existing and add new ones
  const productGrid = document.querySelector(".product-grid");
  const existingProducts = productGrid.querySelectorAll(".product-item");

  // Update existing products
  existingProducts.forEach((item, index) => {
    const base = (index + 1);
    const imgs = item.querySelectorAll("img");
    imgs.forEach((img, imgIndex) => {
      const key = imgIndex === 0 ? "product" + base + "Image" : "product" + base + imgIndex + "Image";
      const src = localStorage.getItem(key);
      if (src) {
        img.src = src;
      }
    });
  });

  // Add new products from localStorage
  let productIndex = existingProducts.length + 1;
  while (localStorage.getItem("product" + productIndex + "Image")) {
    const newProductDiv = document.createElement("div");
    newProductDiv.className = "product-item";
    newProductDiv.innerHTML = `
            <img src="${localStorage.getItem(
              "product" + productIndex + "Image"
            )}" alt="Product ${productIndex}">
            <h3>New Product</h3>
            <button class="inquire-btn">Inquire Now</button>
        `;
    productGrid.appendChild(newProductDiv);
    productIndex++;
  }

  // About image
  const aboutImage = localStorage.getItem("aboutImage");
  if (aboutImage) {
    document.querySelector(".about-image img").src = aboutImage;
  }

  // Carousel images
  const carouselImages = document.querySelectorAll(
    "#carousel .carousel-slide img"
  );
  carouselImages.forEach((img, index) => {
    const carouselImage = localStorage.getItem(
      "carousel" + (index + 1) + "Image"
    );
    if (carouselImage) {
      img.src = carouselImage;
    }
  });

  // Video
  const videoSrc = localStorage.getItem("videoImage");
  if (videoSrc) {
    const videoElement = document.getElementById("featured-video");
    if (videoElement) {
      videoElement.src = videoSrc;
    }
  }
}

// Smooth scrolling for navigation links
document.querySelectorAll("nav a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70, // Adjust for fixed header
        behavior: "smooth",
      });
    }
  });
});

// Inquiry functionality removed - now direct WhatsApp links

document.querySelector(".button").addEventListener("click", function () {
  window.scrollTo({
    top: document.getElementById("contact").offsetTop - 70,
    behavior: "smooth",
  });
});

// Simple notification function
function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1001;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-in";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
  const nav = document.querySelector("nav ul");
  nav.classList.toggle("show");
}

// You can add a hamburger menu button later if needed
// const hamburger = document.createElement('div');
// hamburger.innerHTML = '&#9776;';
// hamburger.className = 'hamburger';
// hamburger.onclick = toggleMobileMenu;
// document.querySelector('.container').appendChild(hamburger);

// Carousel functionality
let currentSlide = 0;
const totalSlides = 5;

function showSlide(index) {
  const slide = document.querySelector(".carousel-slide");
  if (slide) {
    slide.style.transform = `translateX(-${index * 20}%)`;
  }
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
}

// Auto-slide every 3 seconds
setInterval(nextSlide, 3000);

// Product Modal Functions
function openProductModal(productIndex) {
  const modal = document.getElementById("product-modal");
  const modalImages = document.getElementById("modal-images");
  modalImages.innerHTML = "";

  const productItem =
    document.querySelectorAll(".product-item")[productIndex - 1];
  const images = productItem.querySelectorAll("img");

  images.forEach((img) => {
    const imgClone = img.cloneNode();
    imgClone.style.display = "block";
    modalImages.appendChild(imgClone);
  });

  modal.style.display = "block";
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  modal.style.display = "none";
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById("product-modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

// Initialize carousel
document.addEventListener("DOMContentLoaded", function () {
  showSlide(currentSlide);
});
