// Load images from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    loadImagesFromStorage();
});

// Function to load images from localStorage
function loadImagesFromStorage() {
    // Hero image
    const heroImage = localStorage.getItem('heroImage');
    if (heroImage) {
        document.querySelector('.hero-image img').src = heroImage;
    }

    // Category images
    const categories = ['birthday', 'anniversary', 'wedding', 'corporate'];
    categories.forEach(cat => {
        const catImage = localStorage.getItem(cat + 'Image');
        if (catImage) {
            const imgElement = document.querySelector(`img[alt*="${cat.charAt(0).toUpperCase() + cat.slice(1)}"]`);
            if (imgElement) {
                imgElement.src = catImage;
            }
        }
    });

    // Product images - load existing and add new ones
    const productGrid = document.querySelector('.product-grid');
    const existingProducts = productGrid.querySelectorAll('.product-item');

    // Update existing products
    existingProducts.forEach((item, index) => {
        const productImage = localStorage.getItem('product' + (index + 1) + 'Image');
        if (productImage) {
            item.querySelector('img').src = productImage;
        }
    });

    // Add new products from localStorage
    let productIndex = existingProducts.length + 1;
    while (localStorage.getItem('product' + productIndex + 'Image')) {
        const newProductDiv = document.createElement('div');
        newProductDiv.className = 'product-item';
        newProductDiv.innerHTML = `
            <img src="${localStorage.getItem('product' + productIndex + 'Image')}" alt="Product ${productIndex}">
            <h3>New Product</h3>
            <button class="inquire-btn">Inquire Now</button>
        `;
        productGrid.appendChild(newProductDiv);
        productIndex++;
    }

    // About image
    const aboutImage = localStorage.getItem('aboutImage');
    if (aboutImage) {
        document.querySelector('.about-image img').src = aboutImage;
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Inquiry functionality
document.querySelectorAll('.inquire-btn').forEach(button => {
    button.addEventListener('click', function() {
        showNotification('Thank you for your interest! We\'ll contact you soon.');
    });
});

document.querySelector('.contact-btn').addEventListener('click', function() {
    window.scrollTo({
        top: document.getElementById('contact').offsetTop - 70,
        behavior: 'smooth'
    });
});

// Simple notification function
function showNotification(message) {
    const notification = document.createElement('div');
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
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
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
    const nav = document.querySelector('nav ul');
    nav.classList.toggle('show');
}

// You can add a hamburger menu button later if needed
// const hamburger = document.createElement('div');
// hamburger.innerHTML = '&#9776;';
// hamburger.className = 'hamburger';
// hamburger.onclick = toggleMobileMenu;
// document.querySelector('.container').appendChild(hamburger);