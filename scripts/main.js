// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            
            // Toggle menu visibility
            navMenu.classList.toggle('active');
            
            // Update accessibility attributes
            navToggle.setAttribute('aria-expanded', !isExpanded);
            
            // Animate hamburger icon
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.classList.remove('active');
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.classList.remove('active');
                navToggle.focus();
            }
        });
    }
    
    // Smooth scrolling for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                event.preventDefault();
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                    navToggle.classList.remove('active');
                }
                
                // Calculate header height for offset
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 80;
                
                // Smooth scroll to target
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Focus management for accessibility
                targetElement.focus({ preventScroll: true });
            }
        });
    });
    
    // Header scroll behavior
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove shadow on scroll
            if (scrollTop > 10) {
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = 'none';
            }
            
            lastScrollTop = scrollTop;
        }, { passive: true });
    }
    
    // Form validation and accessibility enhancements
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                const errorMessage = field.parentNode.querySelector('.error-message');
                
                if (!field.value.trim()) {
                    isValid = false;
                    field.setAttribute('aria-invalid', 'true');
                    
                    if (!errorMessage) {
                        const error = document.createElement('span');
                        error.className = 'error-message';
                        error.setAttribute('role', 'alert');
                        error.textContent = 'Este campo é obrigatório';
                        field.parentNode.appendChild(error);
                    }
                } else {
                    field.setAttribute('aria-invalid', 'false');
                    if (errorMessage) {
                        errorMessage.remove();
                    }
                }
            });
            
            if (!isValid) {
                event.preventDefault();
                const firstError = form.querySelector('[aria-invalid="true"]');
                if (firstError) {
                    firstError.focus();
                }
            }
        });
    });
    
    // Keyboard navigation enhancement
    document.addEventListener('keydown', function(event) {
        // Skip to main content on Tab + Enter
        if (event.key === 'Enter' && event.target.classList.contains('skip-link')) {
            event.preventDefault();
            const mainContent = document.querySelector('#main-content');
            if (mainContent) {
                mainContent.focus();
                mainContent.scrollIntoView();
            }
        }
        
        // Menu navigation with arrow keys
        if (navMenu && navMenu.classList.contains('active')) {
            const menuItems = navMenu.querySelectorAll('a');
            const currentIndex = Array.from(menuItems).indexOf(document.activeElement);
            
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                const nextIndex = currentIndex < menuItems.length - 1 ? currentIndex + 1 : 0;
                menuItems[nextIndex].focus();
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : menuItems.length - 1;
                menuItems[prevIndex].focus();
            }
        }
    });
    
    // Lazy loading for images (if supported)
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Analytics and tracking (placeholder for future implementation)
    function trackPageView() {
        // Implementation would depend on analytics service
        console.log('Page view tracked:', window.location.pathname);
    }
    
    function trackEvent(category, action, label) {
        // Implementation would depend on analytics service
        console.log('Event tracked:', { category, action, label });
    }
    
    // Track initial page view
    trackPageView();
    
    // Track button clicks
    const buttons = document.querySelectorAll('button, .card-button, .cta-button, .sidebar-button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const text = this.textContent.trim();
            trackEvent('Button', 'Click', text);
        });
    });
    
    // Track external link clicks
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            const url = this.href;
            trackEvent('External Link', 'Click', url);
        });
    });
    
    // Performance monitoring
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                const domContentLoadedTime = perfData.domContentLoadedEventEnd - perfData.navigationStart;
                
                console.log('Performance metrics:', {
                    pageLoadTime,
                    domContentLoadedTime
                });
                
                // Track performance if page load is slow
                if (pageLoadTime > 3000) {
                    trackEvent('Performance', 'Slow Load', pageLoadTime + 'ms');
                }
            }, 0);
        });
    }
    
    // Error handling
    window.addEventListener('error', function(event) {
        console.error('JavaScript error:', event.error);
        trackEvent('JavaScript', 'Error', event.error.message);
    });
    
    // Accessibility enhancements for touch devices
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // Remove hover effects on touch devices
        const style = document.createElement('style');
        style.textContent = `
            .touch-device *:hover {
                background-color: inherit !important;
                transform: none !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Progressive enhancement for older browsers
    function isModernBrowser() {
        return !!(
            window.Promise &&
            window.fetch &&
            window.IntersectionObserver &&
            Element.prototype.classList
        );
    }
    
    if (!isModernBrowser()) {
        document.body.classList.add('legacy-browser');
        console.warn('Legacy browser detected. Some features may be limited.');
    }
});

// Service Worker registration for PWA capabilities (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}

// Utility functions
const utils = {
    // Debounce function for performance
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Format date for Brazilian locale
    formatDate: function(date) {
        return new Date(date).toLocaleDateString('pt-BR');
    },
    
    // Validate CPF (Brazilian document)
    validateCPF: function(cpf) {
        cpf = cpf.replace(/[^\d]+/g, '');
        if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
        
        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        if (remainder !== parseInt(cpf.charAt(9))) return false;
        
        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cpf.charAt(i)) * (11 - i);
        }
        remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        return remainder === parseInt(cpf.charAt(10));
    },
    
    // Format phone number
    formatPhone: function(phone) {
        phone = phone.replace(/[^\d]+/g, '');
        if (phone.length === 11) {
            return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        } else if (phone.length === 10) {
            return phone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        }
        return phone;
    }
};

// Make utils available globally
window.GuiaEstudante = { utils };
