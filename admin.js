// Admin Login Functionality
document.getElementById("login").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Simple authentication (in production, use proper authentication)
  if (username === "rishabsainiupw3112@gmail.com" && password === "RSS3112") {
    document.getElementById("login-form").style.display = "none";
    document.getElementById("admin-dashboard").style.display = "block";
    loadSavedImages();
  } else {
    alert("Invalid credentials");
  }
});

// Load saved images from localStorage
function loadSavedImages() {
  const images = [
    "hero",
    "birthday",
    "anniversary",
    "wedding",
    "corporate",
    "product1",
    "product2",
    "product3",
    "product4",
    "about",
  ];
  images.forEach((img) => {
    const savedUrl = localStorage.getItem(img + "Image");
    if (savedUrl) {
      document.getElementById(img + "-preview").src = savedUrl;
    }
  });
}

// Update image function
function updateImage(imageType) {
  const fileInput = document.getElementById(imageType + "-file");
  const file = fileInput.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const base64 = e.target.result;
      localStorage.setItem(imageType + "Image", base64);
      document.getElementById(imageType + "-preview").src = base64;
      alert("Image updated successfully!");
    };
    reader.readAsDataURL(file);
  } else {
    alert("Please select a file");
  }
}

// Add new product functionality
function addNewProduct() {
  const productsContainer = document.getElementById("products-container");
  const productCount = productsContainer.children.length + 1;
  const newProductId = "product" + productCount;

  const productDiv = document.createElement("div");
  productDiv.className = "product-item-admin";
  productDiv.innerHTML = `
        <img id="${newProductId}-preview" src="https://via.placeholder.com/250x250/CCCCCC/FFFFFF?text=New+Product" alt="New Product">
        <input type="file" id="${newProductId}-file" accept="image/*">
        <button onclick="updateImage('${newProductId}')">Update</button>
        <button onclick="removeProduct('${newProductId}')">Remove</button>
    `;

  productsContainer.appendChild(productDiv);
  localStorage.setItem(
    newProductId + "Image",
    "https://via.placeholder.com/250x250/CCCCCC/FFFFFF?text=New+Product"
  );
}

// Remove product functionality
function removeProduct(productId) {
  const productDiv = document.getElementById(
    productId + "-preview"
  ).parentElement;
  productDiv.remove();
  localStorage.removeItem(productId + "Image");
}

// Logout function
function logout() {
  document.getElementById("login-form").style.display = "block";
  document.getElementById("admin-dashboard").style.display = "none";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}
