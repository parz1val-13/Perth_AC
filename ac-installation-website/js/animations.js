// CoolAir Perth - Advanced Animations and Visual Effects

class AnimationController {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupParallaxEffects();
        this.setupCounterAnimations();
        this.setupTypingEffect();
        this.setupLoadingAnimations();
    }
    
    // Advanced scroll-triggered animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: [0, 0.25, 0.5, 0.75, 1],
            rootMargin: '-50px 0px -50px 0px'
        };
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const element = entry.target;
                const animationType = element.dataset.animation || 'fadeInUp';
                const delay = element.dataset.delay || 0;
                
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        element.classList.add('animate', animationType);
                        
                        // Trigger counter animations
                        if (element.classList.contains('counter')) {
                            this.animateCounter(element);
                        }
                        
                        // Trigger progress bars
                        if (element.classList.contains('progress-bar')) {
                            this.animateProgressBar(element);
                        }
                    }, delay);
                }
            });
        }, observerOptions);
        
        // Observe elements with animation data attributes
        document.querySelectorAll('[data-animation]').forEach(el => {
            scrollObserver.observe(el);
        });
        
        // Default elements to animate
        document.querySelectorAll('.service-card, .testimonial-card, .feature-item, .animate-on-scroll').forEach(el => {
            scrollObserver.observe(el);
        });
    }
    
    // Enhanced hover effects
    setupHoverEffects() {
        // 3D tilt effect for cards
        document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
        
        // Button magnetic effect
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
        
        // Image zoom effect
        document.querySelectorAll('.hover-zoom').forEach(img => {
            img.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.05)';
            });
            
            img.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1)';
            });
        });
    }
    
    // Parallax scrolling effects
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        window.addEventListener('scroll', this.debounce(() => {
            const scrollTop = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrollTop * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        }, 10));
    }
    
    // Animated counters
    animateCounter(element) {
        const target = parseInt(element.dataset.target || element.textContent);
        const duration = parseInt(element.dataset.duration || 2000);
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }
    
    // Animated progress bars
    animateProgressBar(element) {
        const percentage = element.dataset.percentage || 75;
        element.style.width = '0%';
        
        setTimeout(() => {
            element.style.transition = 'width 2s ease-in-out';
            element.style.width = percentage + '%';
        }, 100);
    }
    
    // Typing effect for text
    setupTypingEffect() {
        document.querySelectorAll('.typing-effect').forEach(element => {
            const text = element.textContent;
            const speed = parseInt(element.dataset.speed || 50);
            element.textContent = '';
            
            let index = 0;
            const typeWriter = () => {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                    setTimeout(typeWriter, speed);
                }
            };
            
            // Start typing when element comes into view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        typeWriter();
                        observer.unobserve(element);
                    }
                });
            });
            
            observer.observe(element);
        });
    }
    
    // Loading animations
    setupLoadingAnimations() {
        // Stagger animation for elements
        document.querySelectorAll('.stagger-animation').forEach(container => {
            const children = container.children;
            Array.from(children).forEach((child, index) => {
                child.style.animationDelay = `${index * 0.1}s`;
                child.classList.add('animate-stagger');
            });
        });
        
        // Pulse effect for highlighted elements
        document.querySelectorAll('.pulse-effect').forEach(element => {
            setInterval(() => {
                element.classList.add('pulse');
                setTimeout(() => element.classList.remove('pulse'), 1000);
            }, 3000);
        });
    }
    
    // Utility: Debounce function
    debounce(func, wait) {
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
    
    // Public method to trigger animation on element
    triggerAnimation(element, animationType = 'fadeInUp') {
        element.classList.add('animate', animationType);
    }
    
    // Public method to reset animations
    resetAnimations() {
        document.querySelectorAll('.animate').forEach(el => {
            el.classList.remove('animate');
        });
    }
}

// Particle system for background effects
class ParticleSystem {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            particleCount: options.particleCount || 50,
            particleColor: options.particleColor || '#0066cc',
            particleSize: options.particleSize || 2,
            speed: options.speed || 1,
            ...options
        };
        this.particles = [];
        this.init();
    }
    
    init() {
        this.createCanvas();
        this.createParticles();
        this.animate();
    }
    
    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1';
        
        this.container.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
    }
    
    createParticles() {
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * this.options.speed,
                vy: (Math.random() - 0.5) * this.options.speed,
                size: Math.random() * this.options.particleSize + 1
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = this.options.particleColor;
            this.ctx.globalAlpha = 0.3;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main animation controller
    window.animationController = new AnimationController();
    
    // Add particle system to hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        new ParticleSystem(heroSection, {
            particleCount: 30,
            particleColor: 'rgba(255, 255, 255, 0.5)',
            particleSize: 1,
            speed: 0.5
        });
    }
    
    // Custom CSS animations
    const animationStyles = `
        .animate {
            animation-duration: 0.8s;
            animation-fill-mode: both;
        }
        
        .fadeInUp {
            animation-name: fadeInUp;
        }
        
        .fadeInLeft {
            animation-name: fadeInLeft;
        }
        
        .fadeInRight {
            animation-name: fadeInRight;
        }
        
        .zoomIn {
            animation-name: zoomIn;
        }
        
        .pulse {
            animation: pulse 1s ease-in-out;
        }
        
        .animate-stagger {
            opacity: 0;
            transform: translateY(20px);
            animation: fadeInUp 0.6s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes zoomIn {
            from {
                opacity: 0;
                transform: scale(0.3);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        @keyframes pulse {
            0% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
            100% {
                transform: scale(1);
            }
        }
        
        .hover-zoom {
            transition: transform 0.3s ease;
            overflow: hidden;
        }
        
        .parallax {
            will-change: transform;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = animationStyles;
    document.head.appendChild(styleSheet);
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AnimationController, ParticleSystem };
}