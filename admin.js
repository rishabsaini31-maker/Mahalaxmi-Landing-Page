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
    "logo",
    "hero",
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
    "homedecor1",
    "homedecor2",
    "homedecor3",
    "homedecor4",
    "homedecor5",
    "homedecor6",
    "homedecor7",
    "homedecor8",
    "homedecor9",
    "homedecor10",
    "wallwatches1",
    "wallwatches2",
    "wallwatches3",
    "wallwatches4",
    "wallwatches5",
    "wallwatches6",
    "wallwatches7",
    "wallwatches8",
    "wallwatches9",
    "wallwatches10",
    "photoframes1",
    "photoframes2",
    "photoframes3",
    "photoframes4",
    "photoframes5",
    "photoframes6",
    "photoframes7",
    "photoframes8",
    "photoframes9",
    "photoframes10",
    "godstatue1",
    "godstatue2",
    "godstatue3",
    "godstatue4",
    "godstatue5",
    "godstatue6",
    "godstatue7",
    "godstatue8",
    "godstatue9",
    "godstatue10",
    "corporate1",
    "corporate2",
    "corporate3",
    "corporate4",
    "corporate5",
    "corporate6",
    "corporate7",
    "corporate8",
    "corporate9",
    "corporate10",
    "birthday1",
    "birthday2",
    "birthday3",
    "birthday4",
    "birthday5",
    "birthday6",
    "birthday7",
    "birthday8",
    "birthday9",
    "birthday10",
    "wedding1",
    "wedding2",
    "wedding3",
    "wedding4",
    "wedding5",
    "wedding6",
    "wedding7",
    "wedding8",
    "wedding9",
    "wedding10",
    "grocery1",
    "grocery2",
    "grocery3",
    "grocery4",
    "grocery5",
    "grocery6",
    "grocery7",
    "grocery8",
    "grocery9",
    "grocery10",
    "anniversary1",
    "anniversary2",
    "anniversary3",
    "anniversary4",
    "anniversary5",
    "anniversary6",
    "anniversary7",
    "anniversary8",
    "anniversary9",
    "anniversary10",
    "seasonablegift1",
    "seasonablegift2",
    "seasonablegift3",
    "seasonablegift4",
    "seasonablegift5",
    "seasonablegift6",
    "seasonablegift7",
    "seasonablegift8",
    "seasonablegift9",
    "seasonablegift10",
    "wallart1",
    "wallart2",
    "wallart3",
    "wallart4",
    "wallart5",
    "wallart6",
    "wallart7",
    "wallart8",
    "wallart9",
    "wallart10",
    "valentinegift1",
    "valentinegift2",
    "valentinegift3",
    "valentinegift4",
    "valentinegift5",
    "valentinegift6",
    "valentinegift7",
    "valentinegift8",
    "valentinegift9",
    "valentinegift10",
    "product1",
    "product2",
    "product3",
    "product4",
    "product11",
    "product12",
    "product21",
    "product22",
    "product31",
    "product32",
    "product41",
    "product42",
    "about",
    "carousel1",
    "carousel2",
    "carousel3",
    "carousel4",
    "carousel5",
    "video",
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
    reader.onload = function (e) {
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
