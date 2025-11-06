// CoolAir Perth - Main JavaScript Functions

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initNavbar();
    initBackToTop();
    initAnimations();
    initSmoothScroll();
    initFormValidation();
    
    // Navbar scroll effect
    function initNavbar() {
        const navbar = document.querySelector('.navbar');
        const navLinks = document.querySelectorAll('.nav-link');
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Hide/show navbar on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 500) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
            
            // Fix: Only update active states for pages with sections, not all pages
            const sections = document.querySelectorAll('section[id]');
            if (sections.length > 0) {
                updateActiveNavLinks(sections, navLinks);
            }
        });
        
        // Clear any unwanted active states on page load
        clearUnwantedActiveStates();
    }
    
    // Function to update active nav links based on scroll position
    function updateActiveNavLinks(sections, navLinks) {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const scrollY = window.scrollY;
            
            if (scrollY >= (sectionTop - 200) && scrollY < (sectionTop + sectionHeight - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        // Only update if we found a current section
        if (current) {
            navLinks.forEach(link => {
                // Remove active class from all links
                link.classList.remove('active');
                
                // Add active class to matching link
                const href = link.getAttribute('href');
                if (href && href.includes('#' + current)) {
                    link.classList.add('active');
                }
            });
        }
    }
    
    // Function to clear unwanted active states
    function clearUnwantedActiveStates() {
        const navLinks = document.querySelectorAll('.nav-link');
        const currentPage = window.location.pathname;
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            // Remove active class from all links first
            link.classList.remove('active');
            
            // Add active class only to the current page link
            if (href) {
                if (currentPage.includes('index.html') || currentPage.endsWith('/')) {
                    if (href === 'index.html' || href === '../index.html') {
                        link.classList.add('active');
                    }
                } else if (currentPage.includes('services.html')) {
                    if (href.includes('services.html')) {
                        link.classList.add('active');
                    }
                } else if (currentPage.includes('about.html')) {
                    if (href.includes('about.html')) {
                        link.classList.add('active');
                    }
                } else if (currentPage.includes('gallery.html')) {
                    if (href.includes('gallery.html')) {
                        link.classList.add('active');
                    }
                } else if (currentPage.includes('contact.html')) {
                    if (href.includes('contact.html')) {
                        link.classList.add('active');
                    }
                }
            }
        });
    }
    
    // Back to top button
    function initBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        
        if (backToTopBtn) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('show');
                } else {
                    backToTopBtn.classList.remove('show');
                }
            });
            
            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }
    
    // Smooth scrolling for anchor links
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const targetPosition = target.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Intersection Observer for animations
    function initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);
        
        // Observe elements that should animate
        document.querySelectorAll('.service-card, .testimonial-card, .feature-item').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Form validation and submission
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    clearInputError(input);
                    
                    if (!input.value.trim()) {
                        showInputError(input, 'This field is required');
                        isValid = false;
                    } else if (input.type === 'email' && !isValidEmail(input.value)) {
                        showInputError(input, 'Please enter a valid email address');
                        isValid = false;
                    } else if (input.type === 'tel' && !isValidPhone(input.value)) {
                        showInputError(input, 'Please enter a valid phone number');
                        isValid = false;
                    }
                });
                
                if (isValid) {
                    showNotification('Thank you! Your message has been sent successfully.', 'success');
                    form.reset();
                } else {
                    showNotification('Please correct the errors and try again.', 'error');
                }
            });
        });
    }
    
    // Helper functions
    function showInputError(input, message) {
        clearInputError(input);
        input.classList.add('is-invalid');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        errorDiv.textContent = message;
        input.parentNode.appendChild(errorDiv);
    }
    
    function clearInputError(input) {
        input.classList.remove('is-invalid');
        const errorDiv = input.parentNode.querySelector('.invalid-feedback');
        if (errorDiv) {
            errorDiv.remove();
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }
    
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : type} notification position-fixed`;
        notification.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} me-2"></i>
                <span>${message}</span>
                <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
    
    // Add hover effects to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.6);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Phone number formatting
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 10) {
                value = value.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');
            } else if (value.length >= 7) {
                value = value.replace(/(\d{4})(\d{3})/, '$1 $2');
            } else if (value.length >= 4) {
                value = value.replace(/(\d{4})/, '$1');
            }
            this.value = value;
        });
    });
    
    // Add loading states
    window.setLoading = function(element, loading = true) {
        if (loading) {
            element.disabled = true;
            element.setAttribute('data-original-text', element.innerHTML);
            element.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
        } else {
            element.disabled = false;
            element.innerHTML = element.getAttribute('data-original-text') || 'Submit';
        }
    };
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .service-card, .testimonial-card, .feature-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .service-card.animate, .testimonial-card.animate, .feature-item.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .notification {
            animation: slideInRight 0.3s ease;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        /* Fix navbar button states */
        .navbar-nav .nav-link {
            transition: all 0.3s ease !important;
        }
        
        .navbar-nav .nav-link:not(.active):hover {
            color: var(--primary-color) !important;
            background-color: rgba(0, 102, 204, 0.1) !important;
        }
        
        .navbar-nav .nav-link.active {
            color: var(--primary-color) !important;
            background-color: rgba(0, 102, 204, 0.15) !important;
        }
        
        /* Ensure Get Quote button always has white text */
        .navbar-nav .btn.btn-primary {
            color: white !important;
        }
        
        .navbar-nav .btn.btn-primary:hover {
            color: white !important;
            background: var(--primary-dark) !important;
        }
    `;
    document.head.appendChild(style);
});

// Global utility functions
window.CoolAirUtils = {
    // Show/hide loading overlay
    showLoader: function() {
        const loader = document.createElement('div');
        loader.id = 'globalLoader';
        loader.innerHTML = `
            <div class="d-flex justify-content-center align-items-center h-100">
                <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;"></div>
            </div>
        `;
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.9);
            z-index: 9999;
        `;
        document.body.appendChild(loader);
    },
    
    hideLoader: function() {
        const loader = document.getElementById('globalLoader');
        if (loader) loader.remove();
    },
    
    // Format phone number for display
    formatPhone: function(phone) {
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 10) {
            return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)} ${cleaned.slice(6)}`;
        }
        return phone;
    },
    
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
    }
};