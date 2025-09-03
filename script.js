// Animation Controller
class AnimationController {
    constructor() {
        this.elements = [];
        this.isLoaded = false;
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setup();
            });
        } else {
            this.setup();
        }
    }

    setup() {
        // Get all elements with animation class
        this.elements = document.querySelectorAll('.animate-element');
        
        // Start animations after a brief delay
        setTimeout(() => {
            this.startAnimations();
        }, 300);

        // Setup other interactions
        this.setupScrollIndicator();
        this.setupNavigation();
        this.setupButtons();
    }

    startAnimations() {
        this.elements.forEach((element, index) => {
            const delay = parseFloat(element.dataset.delay) || 0;
            
            setTimeout(() => {
                element.classList.add('animate-in');
            }, delay * 1000);
        });

        this.isLoaded = true;
    }

    setupScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                const contentSection = document.querySelector('.content-section');
                if (contentSection) {
                    contentSection.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        }
    }

    setupNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking on a link
            const navLinks = document.querySelectorAll('.nav-item a');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }

        // Smooth scroll for navigation links
        const navLinks = document.querySelectorAll('.nav-item a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Only handle anchor links
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    }

    setupButtons() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            // Add ripple effect
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                button.appendChild(ripple);
                
                // Handle button actions
                if (button.textContent.includes('Get Started')) {
                    this.handleGetStarted();
                } else if (button.textContent.includes('Watch Demo')) {
                    this.handleWatchDemo();
                }
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
            
            // Hover effects
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-3px) scale(1.02)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    handleGetStarted() {
        // Animate to content section
        const contentSection = document.querySelector('.content-section');
        if (contentSection) {
            contentSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // You can add more logic here for actual functionality
        console.log('Get Started clicked - Add your logic here');
    }

    handleWatchDemo() {
        // Show demo modal or redirect to demo
        alert('Demo functionality - Add your demo video or modal here');
        console.log('Watch Demo clicked - Add your logic here');
    }
}

// Particle System for additional visual effects
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.init();
    }

    init() {
        // Create canvas for particles
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1';
        this.canvas.style.opacity = '0.6';
        
        document.body.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        
        // Create particles
        this.createParticles();
        
        // Start animation
        this.animate();
        
        // Handle resize
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around screen
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Navbar scroll effect
class NavbarController {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.lastScrollY = window.scrollY;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            this.navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            this.navbar.style.backdropFilter = 'blur(20px)';
        } else {
            this.navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            this.navbar.style.backdropFilter = 'blur(20px)';
        }
        
        // Hide/show navbar based on scroll direction
        if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
            this.navbar.style.transform = 'translateY(-100%)';
        } else {
            this.navbar.style.transform = 'translateY(0)';
        }
        
        this.lastScrollY = currentScrollY;
    }
}

// Mouse movement effects
class MouseEffects {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            // Move gradient orbs slightly with mouse
            const orbs = document.querySelectorAll('.gradient-orb');
            orbs.forEach((orb, index) => {
                const speed = (index + 1) * 0.02;
                const x = (mouseX - 0.5) * speed * 100;
                const y = (mouseY - 0.5) * speed * 100;
                
                orb.style.transform = `translate(${x}px, ${y}px)`;
            });

            // Parallax effect on floating elements
            const floatingElements = document.querySelectorAll('.float-element');
            floatingElements.forEach((element, index) => {
                const speed = (index + 1) * 0.01;
                const x = (mouseX - 0.5) * speed * 50;
                const y = (mouseY - 0.5) * speed * 50;
                
                element.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }
}

// Loading animation controller
class LoadingController {
    constructor() {
        this.init();
    }

    init() {
        // Show loading state initially
        document.body.style.overflow = 'hidden';
        
        // Remove loading state when everything is ready
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.body.style.overflow = 'auto';
                document.body.classList.add('loaded');
            }, 500);
        });
    }
}

// Performance optimization utilities
const performanceOptimizer = {
    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Debounce function for resize events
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
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Reduce animations on mobile for better performance
    optimizeForMobile() {
        if (window.innerWidth < 768) {
            // Disable particles on mobile
            const canvas = document.querySelector('canvas');
            if (canvas) {
                canvas.style.display = 'none';
            }

            // Reduce floating elements
            const floatingElements = document.querySelectorAll('.float-element');
            floatingElements.forEach(el => {
                el.style.display = 'none';
            });

            // Simplify gradient orbs
            const orbs = document.querySelectorAll('.gradient-orb');
            orbs.forEach(orb => {
                orb.style.filter = 'blur(40px)';
            });
        }
    }
};

// Intersection Observer for scroll animations
class ScrollAnimationController {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        // Create intersection observer
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        // Observe elements that should animate on scroll
        const scrollElements = document.querySelectorAll('.content-section h2, .content-section p');
        scrollElements.forEach(el => {
            el.classList.add('scroll-animate');
            this.observer.observe(el);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-animate-in');
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Audio controller for button interactions (optional)
class AudioController {
    constructor() {
        this.audioContext = null;
        this.init();
    }

    init() {
        // Initialize Web Audio API (user interaction required)
        document.addEventListener('click', () => {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
        }, { once: true });
    }

    // Play a subtle click sound
    playClickSound() {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
}

// Custom cursor effect (optional enhancement)
class CursorEffect {
    constructor() {
        this.cursor = null;
        this.follower = null;
        this.init();
    }

    init() {
        // Create custom cursor elements
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        this.cursor.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        `;

        this.follower = document.createElement('div');
        this.follower.className = 'cursor-follower';
        this.follower.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transition: all 0.3s ease;
        `;

        document.body.appendChild(this.cursor);
        document.body.appendChild(this.follower);

        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX - 5 + 'px';
            this.cursor.style.top = e.clientY - 5 + 'px';
            
            this.follower.style.left = e.clientX - 20 + 'px';
            this.follower.style.top = e.clientY - 20 + 'px';
        });

        // Add hover effects for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .hamburger');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(1.5)';
                this.follower.style.transform = 'scale(1.2)';
                this.follower.style.borderColor = 'rgba(255, 255, 255, 0.8)';
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
                this.follower.style.transform = 'scale(1)';
                this.follower.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            });
        });

        // Hide custom cursor on mobile
        if (window.innerWidth < 768) {
            this.cursor.style.display = 'none';
            this.follower.style.display = 'none';
        }
    }
}

// Initialize all systems when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    new AnimationController();
    new NavbarController();
    new LoadingController();
    new ScrollAnimationController();
    
    // Enhanced features
    new ParticleSystem();
    new MouseEffects();
    new AudioController();
    
    // Optional enhancements (uncomment to enable)
    // new CursorEffect();
    
    // Optimize for mobile devices
    performanceOptimizer.optimizeForMobile();
});

// Handle window resize
window.addEventListener('resize', performanceOptimizer.debounce(() => {
    performanceOptimizer.optimizeForMobile();
}, 250));

// Add scroll-based animations CSS
const scrollAnimationStyles = `
.scroll-animate {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
}

.scroll-animate-in {
    opacity: 1;
    transform: translateY(0);
}
`;

// Inject scroll animation styles
const scrollStyleSheet = document.createElement('style');
scrollStyleSheet.textContent = scrollAnimationStyles;
document.head.appendChild(scrollStyleSheet);

// Utility functions for external use
window.AnimationUtils = {
    // Animate any element with custom delay
    animateElement(element, delay = 0) {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
    },

    // Add stagger animation to a group of elements
    staggerElements(elements, delayBetween = 100) {
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('animate-in');
            }, index * delayBetween);
        });
    },

    // Create custom particle burst effect
    createParticleBurst(x, y, count = 10) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                background: rgba(255, 255, 255, 0.8);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
            `;

            const angle = (i / count) * Math.PI * 2;
            const velocity = 100 + Math.random() * 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            document.body.appendChild(particle);

            let currentX = x;
            let currentY = y;
            let opacity = 1;

            const animate = () => {
                currentX += vx * 0.016;
                currentY += vy * 0.016 + 2; // gravity
                opacity -= 0.02;

                particle.style.left = currentX + 'px';
                particle.style.top = currentY + 'px';
                particle.style.opacity = opacity;

                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            };

            animate();
        }
    }
};

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AnimationController,
        ParticleSystem,
        NavbarController,
        MouseEffects,
        LoadingController,
        ScrollAnimationController,
        AudioController,
        CursorEffect,
        performanceOptimizer
    };
}