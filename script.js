// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const inquiryForm = document.getElementById('inquiry-form');
const langSwitch = document.querySelector('.lang-switch');
const productCards = document.querySelectorAll('.product-card');

// ===== Smooth Navigation =====
// Add scroll effect to navbar
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Form Validation and Submission =====
inquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        company: document.getElementById('company').value.trim(),
        country: document.getElementById('country').value.trim(),
        product: document.getElementById('product').value,
        quantity: document.getElementById('quantity').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    
    // Validate required fields
    let isValid = true;
    let errorMessage = '';
    
    if (!formData.name) {
        isValid = false;
        errorMessage = 'Please enter your full name.';
    } else if (!isValidEmail(formData.email)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address.';
    } else if (!formData.country) {
        isValid = false;
        errorMessage = 'Please enter your country.';
    } else if (!formData.product) {
        isValid = false;
        errorMessage = 'Please select a product category.';
    } else if (!formData.message) {
        isValid = false;
        errorMessage = 'Please describe your requirements.';
    }
    
    if (!isValid) {
        showNotification(errorMessage, 'error');
        return;
    }
    
    // Form is valid, show success message
    showNotification('Thank you for your inquiry! We will contact you within 24 hours.', 'success');
    
    // Reset form
    inquiryForm.reset();
    
    // Log form data (in production, this would be sent to a server)
    console.log('Form submitted:', formData);
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== Notification System =====
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
        <span class="notification-message">${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Language Switch (Demo) =====
langSwitch.addEventListener('click', function() {
    const spans = this.querySelectorAll('span');
    const currentLang = spans[0].style.color === 'rgb(200, 16, 46)' ? 'EN' : '中文';
    
    if (currentLang === 'EN') {
        spans[0].style.color = '#64748b';
        spans[1].style.color = '#c8102e';
        showNotification('中文版本即将推出 (Chinese version coming soon)', 'info');
    } else {
        spans[0].style.color = '#c8102e';
        spans[1].style.color = '#64748b';
    }
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.product-card, .quality-item, .process-step, .highlight').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ===== Product Card Hover Effects =====
productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===== Mobile Menu Toggle =====
// Create mobile menu toggle button
const mobileMenuToggle = document.createElement('button');
mobileMenuToggle.className = 'mobile-menu-toggle';
mobileMenuToggle.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
`;
mobileMenuToggle.style.cssText = `
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 5px;
`;

// Add styles for mobile menu
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
    .mobile-menu-toggle span {
        width: 25px;
        height: 2px;
        background: #2c3e50;
        transition: all 0.3s ease;
    }
    
    .nav-menu.active {
        display: flex;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: 20px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    
    @media (max-width: 768px) {
        .mobile-menu-toggle {
            display: flex;
        }
        
        .nav-menu {
            display: none;
        }
    }
`;
document.head.appendChild(mobileStyle);

// Insert mobile menu toggle
const navbarContainer = document.querySelector('.navbar .container');
navbarContainer.appendChild(mobileMenuToggle);

// Mobile menu toggle functionality
mobileMenuToggle.addEventListener('click', function() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = this.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        const navMenu = document.querySelector('.nav-menu');
        const spans = mobileMenuToggle.querySelectorAll('span');
        
        navMenu.classList.remove('active');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ===== Lazy Loading for Images =====
// Placeholder for future image optimization
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    console.log('Native lazy loading supported');
} else {
    // Fallback for browsers that don't support lazy loading
    console.log('Native lazy loading not supported');
}

// ===== WhatsApp Integration =====
// Create floating WhatsApp button
const whatsappButton = document.createElement('a');
whatsappButton.href = 'https://wa.me/8613800000000';
whatsappButton.target = '_blank';
whatsappButton.rel = 'noopener noreferrer';
whatsappButton.className = 'whatsapp-float';
whatsappButton.innerHTML = '💬';
whatsappButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 60px;
    height: 60px;
    background: #25D366;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 999;
    transition: all 0.3s ease;
    cursor: pointer;
    text-decoration: none;
`;

whatsappButton.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
});

whatsappButton.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
});

document.body.appendChild(whatsappButton);

// ===== Performance Optimization =====
// Defer non-critical JavaScript
window.addEventListener('load', function() {
    console.log('Page fully loaded');
    
    // Initialize any additional features after page load
    const performanceData = performance.timing;
    const pageLoadTime = performanceData.loadEventEnd - performanceData.navigationStart;
    console.log('Page load time:', pageLoadTime, 'ms');
});

// ===== Cookie Consent (GDPR Compliance) =====
function showCookieConsent() {
    // Check if user has already consented
    if (localStorage.getItem('cookieConsent')) {
        return;
    }
    
    // Create cookie consent banner
    const cookieBanner = document.createElement('div');
    cookieBanner.className = 'cookie-banner';
    cookieBanner.innerHTML = `
        <div class="cookie-content">
            <p>We use cookies to improve your experience. By continuing to visit this site you agree to our use of cookies.</p>
            <div class="cookie-buttons">
                <button class="cookie-accept">Accept</button>
                <button class="cookie-decline">Decline</button>
            </div>
        </div>
    `;
    
    cookieBanner.style.cssText = `
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: #1a1a2e;
        color: white;
        padding: 20px;
        z-index: 1000;
        display: flex;
        justify-content: center;
        animation: slideUp 0.3s ease-out;
    `;
    
    const cookieContent = cookieBanner.querySelector('.cookie-content');
    cookieContent.style.cssText = `
        max-width: 1200px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        flex-wrap: wrap;
    `;
    
    const cookieButtons = cookieBanner.querySelector('.cookie-buttons');
    cookieButtons.style.cssText = `
        display: flex;
        gap: 10px;
    `;
    
    const acceptBtn = cookieBanner.querySelector('.cookie-accept');
    const declineBtn = cookieBanner.querySelector('.cookie-decline');
    
    [acceptBtn, declineBtn].forEach(btn => {
        btn.style.cssText = `
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        `;
    });
    
    acceptBtn.style.background = '#c8102e';
    acceptBtn.style.color = 'white';
    declineBtn.style.background = 'transparent';
    declineBtn.style.color = 'white';
    declineBtn.style.border = '1px solid white';
    
    // Add event listeners
    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'accepted');
        cookieBanner.style.animation = 'slideDown 0.3s ease-out forwards';
        setTimeout(() => cookieBanner.remove(), 300);
    });
    
    declineBtn.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'declined');
        cookieBanner.style.animation = 'slideDown 0.3s ease-out forwards';
        setTimeout(() => cookieBanner.remove(), 300);
    });
    
    // Add animation styles
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        @keyframes slideUp {
            from {
                transform: translateY(100%);
            }
            to {
                transform: translateY(0);
            }
        }
        
        @keyframes slideDown {
            from {
                transform: translateY(0);
            }
            to {
                transform: translateY(100%);
            }
        }
    `;
    document.head.appendChild(animationStyle);
    
    // Add to DOM
    document.body.appendChild(cookieBanner);
}

// Initialize cookie consent after a short delay
setTimeout(showCookieConsent, 1000);

// ===== Analytics Tracking (Placeholder) =====
// Replace with your actual analytics code (Google Analytics, etc.)
function trackEvent(eventName, eventData) {
    console.log('Event tracked:', eventName, eventData);
    // Example: gtag('event', eventName, eventData);
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        trackEvent('button_click', { button: buttonText });
    });
});

// Track form submissions
inquiryForm.addEventListener('submit', function() {
    trackEvent('form_submission', { form: 'inquiry' });
});

// ===== Console Welcome Message =====
console.log('%c中华瓷器网', 'font-size: 24px; font-weight: bold; color: #c8102e;');
console.log('%cChina Ceramics Network', 'font-size: 14px; color: #2c3e50;');
console.log('Welcome to the developer console. For inquiries, please contact: sales@chinaceramics.net');