// TechVolt Electronics - Main JavaScript

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });
}

// Product Tabs (Product Details Page)
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and panels
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked button and corresponding panel
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Quantity Selector
const quantitySelectors = document.querySelectorAll('.quantity-selector');

quantitySelectors.forEach(selector => {
    const decreaseBtn = selector.querySelector('.qty-btn:first-child');
    const increaseBtn = selector.querySelector('.qty-btn:last-child');
    const input = selector.querySelector('input');
    
    if (decreaseBtn && increaseBtn && input) {
        decreaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(input.value);
            const minValue = parseInt(input.min) || 1;
            if (currentValue > minValue) {
                input.value = currentValue - 1;
                updateCartTotal();
            }
        });
        
        increaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(input.value);
            const maxValue = parseInt(input.max) || 999;
            if (currentValue < maxValue) {
                input.value = currentValue + 1;
                updateCartTotal();
            }
        });
        
        input.addEventListener('change', () => {
            const minValue = parseInt(input.min) || 1;
            const maxValue = parseInt(input.max) || 999;
            let value = parseInt(input.value);
            
            if (value < minValue) input.value = minValue;
            if (value > maxValue) input.value = maxValue;
            if (isNaN(value)) input.value = minValue;
            
            updateCartTotal();
        });
    }
});

// Color Option Selection
const colorOptions = document.querySelectorAll('.color-option');

colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        colorOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
    });
});

// Storage Option Selection
const storageOptions = document.querySelectorAll('.storage-option');

storageOptions.forEach(option => {
    option.addEventListener('click', () => {
        storageOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
    });
});

// Wishlist Toggle
const wishlistButtons = document.querySelectorAll('.product-wishlist, .wishlist-btn');

wishlistButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (button.textContent.includes('♡')) {
            button.textContent = button.textContent.replace('♡', '❤️');
            button.style.color = '#FF6B35';
        } else {
            button.textContent = button.textContent.replace('❤️', '♡');
            button.style.color = '';
        }
    });
});

// Thumbnail Gallery (Product Details)
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImageDisplay = document.querySelector('.main-image-display');

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        thumbnail.classList.add('active');
        
        if (mainImageDisplay) {
            mainImageDisplay.textContent = thumbnail.textContent;
        }
    });
});

// Cart Item Remove
const removeButtons = document.querySelectorAll('.remove-btn');

removeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const cartItem = button.closest('.cart-item');
        if (cartItem) {
            cartItem.style.opacity = '0';
            cartItem.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                cartItem.remove();
                updateCartTotal();
                updateCartCount();
            }, 300);
        }
    });
});

// Update Cart Total (simplified version)
function updateCartTotal() {
    // This is a simplified version. In a real app, you'd calculate based on actual prices
    console.log('Cart total updated');
}

// Update Cart Count in Header
function updateCartCount() {
    const cartItems = document.querySelectorAll('.cart-item');
    const badges = document.querySelectorAll('.nav-icon .badge');
    
    badges.forEach(badge => {
        badge.textContent = cartItems.length;
    });
}

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
        
        // In a real application, you would send this data to a server
        console.log('Form submitted:', data);
    });
}

// Add to Cart Button
const addToCartButtons = document.querySelectorAll('.btn:not(.wishlist-btn):not(.qty-btn)');

addToCartButtons.forEach(button => {
    if (button.textContent.includes('Add to Cart') || button.textContent.includes('🛒')) {
        button.addEventListener('click', (e) => {
            // Don't trigger if it's a link
            if (button.tagName === 'BUTTON') {
                e.preventDefault();
                
                // Add animation
                button.textContent = '✓ Added!';
                button.style.background = '#10B981';
                
                // Update cart badge
                const badges = document.querySelectorAll('.nav-icon .badge');
                badges.forEach(badge => {
                    const currentCount = parseInt(badge.textContent) || 0;
                    badge.textContent = currentCount + 1;
                });
                
                // Reset button after delay
                setTimeout(() => {
                    if (button.textContent.includes('Added')) {
                        button.textContent = button.textContent.includes('Add to Cart') ? '🛒 Add to Cart' : '🛒';
                        button.style.background = '';
                    }
                }, 2000);
            }
        });
    }
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for internal anchors
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Search Bar Enhancement
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-bar button');

if (searchInput && searchButton) {
    searchButton.addEventListener('click', (e) => {
        e.preventDefault();
        const searchTerm = searchInput.value.trim();
        
        if (searchTerm) {
            // In a real application, this would trigger a search
            console.log('Searching for:', searchTerm);
            // Redirect to shop page with search parameter
            window.location.href = `shop.html?search=${encodeURIComponent(searchTerm)}`;
        }
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchButton.click();
        }
    });
}

// Promo Code Application
const promoInput = document.querySelector('.promo-input-group input');
const promoButton = document.querySelector('.promo-input-group .btn');

if (promoInput && promoButton) {
    promoButton.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        
        if (code) {
            // Simulate promo code validation
            const validCodes = ['SAVE20', 'WELCOME10', 'DISCOUNT15'];
            
            if (validCodes.includes(code)) {
                alert(`Promo code "${code}" applied successfully!`);
            } else {
                alert('Invalid promo code. Please try again.');
            }
        }
    });
}

// Scroll to Top on Page Load
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
});

console.log('TechVolt Electronics - Website Loaded Successfully! ⚡');
