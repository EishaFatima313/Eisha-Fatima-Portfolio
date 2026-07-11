/**
 * Eisha Fatima - Portfolio Website
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    Navigation.init();
    Theme.init();
    TypingEffect.init();
    ScrollAnimations.init();
    SkillBars.init();
    ContactForm.init();
    ScrollToTop.init();
});

/**
 * Navigation Module
 * Handles navbar scroll effects, mobile menu, and active link highlighting
 */
const Navigation = {
    navbar: null,
    navToggle: null,
    navMenu: null,
    navLinks: null,
    sections: null,

    init() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section[id]');

        this.addEventListeners();
    },

    addEventListeners() {
        // Scroll effect for navbar
        window.addEventListener('scroll', () => this.handleScroll());

        // Mobile menu toggle
        this.navToggle.addEventListener('click', () => this.toggleMobileMenu());

        // Close mobile menu on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });

        // Active link highlighting
        window.addEventListener('scroll', () => this.highlightActiveLink());
    },

    handleScroll() {
        // Add scrolled class when page is scrolled
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    },

    toggleMobileMenu() {
        this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
    },

    closeMobileMenu() {
        this.navToggle.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = '';
    },

    highlightActiveLink() {
        const scrollPosition = window.scrollY + 100;

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
};

/**
 * Theme Module
 * Handles dark/light theme toggle with localStorage persistence
 */
const Theme = {
    toggle: null,
    icon: null,
    html: null,

    init() {
        this.toggle = document.getElementById('theme-toggle');
        this.icon = this.toggle.querySelector('i');
        this.html = document.documentElement;

        this.loadSavedTheme();
        this.addEventListeners();
    },

    loadSavedTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.html.setAttribute('data-theme', savedTheme);
        this.updateIcon(savedTheme);
    },

    addEventListeners() {
        this.toggle.addEventListener('click', () => this.toggleTheme());
    },

    toggleTheme() {
        const currentTheme = this.html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        this.html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateIcon(newTheme);

        // Add animation
        this.toggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            this.toggle.style.transform = '';
        }, 300);
    },

    updateIcon(theme) {
        if (theme === 'dark') {
            this.icon.classList.remove('fa-moon');
            this.icon.classList.add('fa-sun');
        } else {
            this.icon.classList.remove('fa-sun');
            this.icon.classList.add('fa-moon');
        }
    }
};

/**
 * Typing Effect Module
 * Creates a typing animation for the hero section title
 */
const TypingEffect = {
    element: null,
    texts: ['Tech Enthusiast', 'Problem Solver', 'Lifelong Learner', 'Innovator'],
    textIndex: 0,
    charIndex: 0,
    isDeleting: false,
    typingSpeed: 100,
    deletingSpeed: 50,
    pauseTime: 2000,

    init() {
        this.element = document.querySelector('.typing-text');
        if (this.element) {
            this.type();
        }
    },

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let speed = this.isDeleting ? this.deletingSpeed : this.typingSpeed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            speed = this.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            speed = 500;
        }

        setTimeout(() => this.type(), speed);
    }
};

/**
 * Scroll Animations Module
 * Handles reveal animations on scroll using Intersection Observer
 */
const ScrollAnimations = {
    observer: null,

    init() {
        // Check if browser supports Intersection Observer
        if ('IntersectionObserver' in window) {
            this.createObserver();
            this.observeElements();
        } else {
            // Fallback for older browsers
            this.fallbackAnimation();
        }
    },

    createObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    // Stop observing once animated
                    this.observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
    },

    observeElements() {
        const elements = document.querySelectorAll('[data-aos]');
        elements.forEach(el => this.observer.observe(el));
    },

    fallbackAnimation() {
        const elements = document.querySelectorAll('[data-aos]');
        elements.forEach(el => el.classList.add('aos-animate'));
    }
};

/**
 * Skill Bars Module
 * Animates skill progress bars when they come into view
 */
const SkillBars = {
    observer: null,

    init() {
        if ('IntersectionObserver' in window) {
            this.createObserver();
            this.observeSkillBars();
        }
    },

    createObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateProgressBar(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
    },

    observeSkillBars() {
        const progressBars = document.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => this.observer.observe(bar));
    },

    animateProgressBar(progressBar) {
        const progress = progressBar.getAttribute('data-progress');
        // Small delay before animation starts
        setTimeout(() => {
            progressBar.style.width = `${progress}%`;
        }, 200);
    }
};

/**
 * Contact Form Module
 * Handles form validation and submission
 */
const ContactForm = {
    form: null,

    init() {
        this.form = document.getElementById('contact-form');
        if (this.form) {
            this.addEventListeners();
        }
    },

    addEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    },

    handleSubmit(e) {
        e.preventDefault();

        // Validate all fields
        const inputs = this.form.querySelectorAll('input, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            this.showSuccessMessage();
            this.form.reset();
        }
    },

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Required validation
        if (field.required && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Show error or clear it
        if (!isValid) {
            this.showError(field, errorMessage);
        } else {
            this.clearError(field);
        }

        return isValid;
    },

    showError(field, message) {
        this.clearError(field);

        field.style.borderColor = '#ef4444';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    },

    clearError(field) {
        field.style.borderColor = '';
        const errorDiv = field.parentNode.querySelector('.form-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    },

    showSuccessMessage() {
        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.style.cssText = `
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            margin-bottom: 1.5rem;
            text-align: center;
            animation: slideDown 0.3s ease;
        `;
        successDiv.innerHTML = `
            <i class="fas fa-check-circle" style="margin-right: 0.5rem;"></i>
            Message sent successfully! I'll get back to you soon.
        `;

        // Add animation keyframes
        if (!document.getElementById('success-animation')) {
            const style = document.createElement('style');
            style.id = 'success-animation';
            style.textContent = `
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }

        this.form.insertBefore(successDiv, this.form.firstChild);

        // Remove success message after 5 seconds
        setTimeout(() => {
            successDiv.style.animation = 'slideDown 0.3s ease reverse';
            setTimeout(() => successDiv.remove(), 300);
        }, 5000);
    }
};

/**
 * Scroll to Top Module
 * Handles the scroll to top button functionality
 */
const ScrollToTop = {
    button: null,
    threshold: 500,

    init() {
        this.button = document.getElementById('scroll-top');
        if (this.button) {
            this.addEventListeners();
        }
    },

    addEventListeners() {
        window.addEventListener('scroll', () => this.handleScroll());
        this.button.addEventListener('click', () => this.scrollToTop());
    },

    handleScroll() {
        if (window.scrollY > this.threshold) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    },

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};

/**
 * Smooth Scroll for Anchor Links
 * Enhanced smooth scrolling with offset for fixed navbar
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

/**
 * Preloader (Optional)
 * Can be enabled if you want a loading screen
 */
const Preloader = {
    init() {
        window.addEventListener('load', () => {
            const preloader = document.querySelector('.preloader');
            if (preloader) {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 300);
            }
        });
    }
};

/**
 * Parallax Effect (Optional Enhancement)
 * Adds subtle parallax to hero section
 */
const Parallax = {
    init() {
        const hero = document.querySelector('.hero');
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrolled = window.scrollY;
                const heroContent = hero.querySelector('.hero-content');
                if (heroContent && scrolled < window.innerHeight) {
                    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                    heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
                }
            });
        }
    }
};

// Uncomment to enable optional features
// Preloader.init();
// Parallax.init();

/**
 * Console Easter Egg
 * A fun message for developers who check the console
 */
console.log(`
%c👋 Hello Developer!
%cInterested in how this was built? Check out the source code!

Built with ❤️ using HTML, CSS, and JavaScript
`, 
    'font-size: 20px; font-weight: bold; color: #6366f1;',
    'font-size: 12px; color: #64748b;'
);
