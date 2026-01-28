/* ===================================================================
   COMMUNITY CARE - NONPROFIT WEBSITE
   Interactive JavaScript
   =================================================================== */

/**
 * MOBILE NAVIGATION TOGGLE
 * Handles hamburger menu and mobile navigation display
 */
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    // Toggle mobile menu on hamburger click
    hamburger.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = mobileMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnHamburger && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    /**
     * ACTIVE NAV LINK HIGHLIGHTING
     * Highlights the current page in navigation
     */
    updateActiveNavLink();
    window.addEventListener('hashchange', updateActiveNavLink);

    function updateActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /**
     * FORM SUBMISSION HANDLER
     * Prevents default form submission and shows user feedback
     */
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Allow form submission for contact and newsletter (they use mailto: links or default behavior)
            // This is a placeholder for future backend integration
            console.log('Form submitted:', this);
        });
    });

    /**
     * SMOOTH SCROLL FOR ANCHOR LINKS
     * Already handled by CSS scroll-behavior: smooth, but this adds fallback
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /**
     * FAQ ACCORDION FUNCTIONALITY
     * Enhanced details/summary elements with styling
     */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const summary = item.querySelector('summary');
        
        summary.addEventListener('click', function() {
            // Close other open FAQs (optional - remove this for multiple open FAQs)
            // faqItems.forEach(otherItem => {
            //     if (otherItem !== item && otherItem.open) {
            //         otherItem.open = false;
            //     }
            // });
        });
    });

    /**
     * LAZY LOADING PLACEHOLDER
     * Can be expanded for actual image lazy loading
     */
    if ('IntersectionObserver' in window) {
        const lazyElements = document.querySelectorAll('[data-lazy]');
        const lazyObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    if (element.tagName === 'IMG') {
                        element.src = element.dataset.src;
                    }
                    element.removeAttribute('data-lazy');
                    observer.unobserve(element);
                }
            });
        });

        lazyElements.forEach(element => lazyObserver.observe(element));
    }

    /**
     * ADD TO CART / DONATION TRACKING PLACEHOLDER
     * This would integrate with a backend donation system
     */
    window.trackDonation = function(amount, program) {
        console.log(`Donation tracked: $${amount} to ${program}`);
        // Here you would send data to your analytics or backend
    };

    /**
     * NEWSLETTER SIGNUP HANDLER
     * Validates email and provides feedback
     */
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput && !isValidEmail(emailInput.value)) {
                e.preventDefault();
                emailInput.style.borderColor = '#d32f2f';
                showNotification('Please enter a valid email address', 'error');
            } else {
                e.preventDefault();
                showNotification('Thank you for subscribing!', 'success');
                this.reset();
            }
        });
    }

    /**
     * CONTACT FORM VALIDATION
     */
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#d32f2f';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (!isValid) {
                e.preventDefault();
                showNotification('Please fill in all fields', 'error');
            } else {
                e.preventDefault();
                showNotification('Thank you for your message! We\'ll be in touch soon.', 'success');
                this.reset();
            }
        });
    }

    /**
     * SEARCH FUNCTIONALITY PLACEHOLDER
     * Can be expanded for search across news/events
     */
    window.searchContent = function(query) {
        console.log(`Search query: ${query}`);
        // Implement search logic here
    };

    /**
     * PAGE ANALYTICS TRACKING PLACEHOLDER
     * Can be integrated with Google Analytics or similar
     */
    window.trackPageView = function(pageName) {
        console.log(`Page view: ${pageName}`);
        // Send to analytics service
    };

    // Track initial page view
    trackPageView(document.title);

    /**
     * PRINT DONATION RECEIPT FUNCTIONALITY
     * Placeholder for donation confirmation
     */
    window.printReceipt = function(donationDetails) {
        console.log('Printing receipt for donation:', donationDetails);
        // Implementation would go here
    };
});

/**
 * EMAIL VALIDATION HELPER
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * NOTIFICATION SYSTEM
 * Displays temporary notifications to users
 * @param {string} message - Message to display
 * @param {string} type - 'success' or 'error'
 * @param {number} duration - Time to show notification (ms)
 */
function showNotification(message, type = 'info', duration = 3000) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#52b788' : '#d32f2f'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        word-wrap: break-word;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;

    // Add animation
    const style = document.createElement('style');
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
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
    }

    // Add to page
    document.body.appendChild(notification);

    // Remove after duration
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, duration);
}

/**
 * DARK MODE TOGGLE FUNCTIONALITY (Optional)
 * Placeholder for dark mode support in future
 */
window.toggleDarkMode = function() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
};

// Load dark mode preference if exists
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

/**
 * SCROLL-TO-TOP BUTTON FUNCTIONALITY
 * Shows/hides a button when user scrolls down
 */
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.textContent = '↑';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    padding: 12px 16px;
    background-color: #2d6a4f;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    font-size: 20px;
    font-weight: bold;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

scrollToTopBtn.addEventListener('mouseover', () => {
    scrollToTopBtn.style.backgroundColor = '#52b788';
    scrollToTopBtn.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseout', () => {
    scrollToTopBtn.style.backgroundColor = '#2d6a4f';
    scrollToTopBtn.style.transform = 'scale(1)';
});

/**
 * GENERAL UTILITIES
 */

// Debounce function for resize/scroll events
window.debounce = function(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// Format date function
window.formatDate = function(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
};

// Functions available globally on window object for external use
// showNotification and isValidEmail are already available as window.showNotification and window.isValidEmail
