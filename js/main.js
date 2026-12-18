/**
 * PORTFOLIO - MAIN JAVASCRIPT
 * Built with Vanilla JavaScript (ES6+)
 * Security-Focused & Performance Optimized
 * No Third-Party Dependencies
 * 
 * Custom for Anup Dakua's Portfolio
 */

(function() {
    'use strict';

    // ============================================
    // 1. DOM ELEMENTS
    // ============================================
    const elements = {
        header: document.getElementById('header'),
        navToggle: document.getElementById('navToggle'),
        navMenu: document.getElementById('navMenu'),
        navLinks: document.querySelectorAll('.nav-link'),
        heroSection: document.querySelector('.hero-section'),
        statsNumbers: document.querySelectorAll('.stat-number'),
        contactForm: document.getElementById('contactForm'),
        formStatus: document.getElementById('formStatus'),
        projectCards: document.querySelectorAll('.project-card'),
        skillCategories: document.querySelectorAll('.skill-category')
    };

    // ============================================
    // 2. CONFIGURATION (Anup's Details)
    // ============================================
    const config = {
        scrollOffset: 70,
        navHeight: 80,
        animationThreshold: 0.1,
        formTimeout: 3000,
        statsAnimationDuration: 2500,
        intersectionOptions: {
            threshold: elements.animationThreshold,
            rootMargin: '0px'
        },
        // Anup's Contact Information
        contactInfo: {
            email: 'anup.dakua@gmail.com',
            phone: '+918411883884',
            linkedin: 'https://linkedin.com/in/anup-dakua',
            location: 'Pune, India 411028'
        },
        // Certifications to display
        certifications: [
            'AWS Certified Solutions Architect – Associate',
            'HashiCorp Certified Terraform Associate',
            'Certified Associate in Python Programming (PCAP)',
            'Associate Oracle Cloud Infrastructure Foundation'
        ],
        // Awards and Recognition
        awards: [
            'Circle of Excellence Team Award — HSBC, 2024',
            'Pat on the Back Award — HSBC, 2019 & 2020',
            'Customer Delight / Star of the Month — Capgemini',
            'Best Innovation Team Award — CenturyLink',
            'Feather on the Cap Award — Wipro'
        ]
    };

    // ============================================
    // 3. UTILITY FUNCTIONS (Security-Focused)
    // ============================================

    /**
     * Sanitize input to prevent XSS attacks
     * @param {string} str - Input string to sanitize
     * @returns {string} Sanitized string
     */
    function sanitizeInput(str) {
        if (typeof str !== 'string') return '';
        
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /**
     * Validate email format
     * @param {string} email - Email to validate
     * @returns {boolean} True if valid
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(sanitizeInput(email));
    }

    /**
     * Validate phone number (Indian format)
     * @param {string} phone - Phone to validate
     * @returns {boolean} True if valid
     */
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.?[0-9]{4,6}$/;
        return phoneRegex.test(sanitizeInput(phone));
    }

    /**
     * Debounce function for performance optimization
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in ms
     * @returns {Function} Debounced function
     */
    function debounce(func, wait) {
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

    /**
     * Throttle function for scroll events
     * @param {Function} func - Function to throttle
     * @param {number} limit - Time limit in ms
     * @returns {Function} Throttled function
     */
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Generate unique ID
     * @returns {string} Unique ID
     */
    function generateId() {
        return 'id-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // ============================================
    // 4. NAVIGATION FUNCTIONS
    // ============================================

    /**
     * Initialize navigation functionality
     */
    function initNavigation() {
        // Mobile menu toggle
        if (elements.navToggle && elements.navMenu) {
            elements.navToggle.addEventListener('click', () => {
                const isExpanded = elements.navToggle.getAttribute('aria-expanded') === 'true';
                
                elements.navToggle.classList.toggle('active');
                elements.navToggle.setAttribute('aria-expanded', !isExpanded);
                elements.navMenu.classList.toggle('active');
            });

            // Close menu when clicking a link
            elements.navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (window.innerWidth <= 768) {
                        elements.navToggle.classList.remove('active');
                        elements.navToggle.setAttribute('aria-expanded', 'false');
                        elements.navMenu.classList.remove('active');
                    }
                });
            });

            // Close menu on resize
            window.addEventListener('resize', debounce(() => {
                if (window.innerWidth > 768) {
                    elements.navToggle.classList.remove('active');
                    elements.navToggle.setAttribute('aria-expanded', 'false');
                    elements.navMenu.classList.remove('active');
                }
            }, 250));
        }

        // Smooth scroll for navigation links
        elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href.startsWith('#')) {
                    e.preventDefault();
                    
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const headerOffset = config.scrollOffset;
                        const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                        const offsetPosition = elementPosition - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });

                        // Update active link state
                        updateActiveNavLink(targetId);
                    }
                }
            });
        });

        // Header scroll effect
        let lastScrollY = window.scrollY;
        
        const handleScroll = () => {
            if (!elements.header) return;
            
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                elements.header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            } else {
                elements.header.style.boxShadow = 'none';
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', throttle(handleScroll, 16));
    }

    /**
     * Update active navigation link based on scroll position
     */
    function updateActiveNavLink(targetId) {
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.getBoundingClientRect().top + window.innerHeight / 2;
            
            if (Math.abs(sectionTop - window.pageYOffset) < sectionHeight / 3) {
                elements.navLinks.forEach(link => {
                    link.classList.remove('active');
                    
                    if (link.getAttribute('href') === '#' + targetId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ============================================
    // 5. SCROLL ANIMATIONS (Intersection Observer)
    // ============================================

    /**
     * Initialize scroll-triggered animations
     */
    function initScrollAnimations() {
        const animatedElements = [
            ...elements.projectCards,
            ...elements.skillCategories
        ];

        if ('IntersectionObserver' in window) {
            const observerOptions = config.intersectionOptions;
            
            const animationObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        
                        // Stop observing once animated
                        animationObserver.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            animatedElements.forEach(element => {
                if (element.style.opacity !== '1') {
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(30px)';
                    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    animationObserver.observe(element);
                }
            });
        }
    }

    // ============================================
    // 6. STATS ANIMATION
    // ============================================

    /**
     * Animate stats numbers when they come into view
     */
    function initStatsAnimation() {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('stats-visible');
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statsContainer = document.querySelector('.stats-container');
        
        if (statsContainer) {
            statsObserver.observe(statsContainer);
        }
    }

    /**
     * Animate a single number counter
     * @param {HTMLElement} element - Number element
     * @param {number} target - Target value to animate to
     */
    function animateCounter(element, target) {
        // Prevent multiple animations on same element
        if (element.classList.contains('animating')) return;
        
        element.classList.add('animating');
        
        const duration = config.statsAnimationDuration;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (easeOutQuart)
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            
            const currentValue = Math.floor(target * easeProgress);
            element.textContent = currentValue;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                // Ensure final value is exact
                element.textContent = target + '+';
            }
        }

        requestAnimationFrame(updateCounter);
    }

    /**
     * Fallback: Animate stats immediately after page load if not already animated
     */
    function animateStatsOnLoad() {
        setTimeout(() => {
            const statsContainer = document.querySelector('.stats-container');
            if (statsContainer) {
                const statNumbers = statsContainer.querySelectorAll('.stat-number');
                
                // Check if any number is still at '0' or hasn't animated
                let needsAnimation = false;
                statNumbers.forEach(stat => {
                    const currentText = stat.textContent.replace('+', '');
                    const target = parseInt(stat.getAttribute('data-target')) || 0;
                    
                    // If current value is 0 and target is not 0, animate
                    if (parseInt(currentText) === 0 && target > 0) {
                        needsAnimation = true;
                    }
                });
                
                if (needsAnimation) {
                    console.log('🔄 Stats need animation on load');
                    statNumbers.forEach(stat => {
                        const target = parseInt(stat.getAttribute('data-target')) || 0;
                        animateCounter(stat, target);
                    });
                }
            }
        }, 500); // Wait half a second to allow initial render
    }

    /**
     * Initialize stats animation when visible (with immediate fallback)
     */
    function initStats() {
        const statsContainer = document.querySelector('.stats-container');
        
        if (statsContainer) {
            // Check if stats are already in view on page load
            const statsRect = statsContainer.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            // If stats container is within 20% of viewport, animate immediately
            const isInView = statsRect.top < viewportHeight * 0.8 && 
                            statsRect.bottom > 0 &&
                            statsRect.height > 0;
            
            if (isInView) {
                // Animate immediately on page load
                statsContainer.querySelectorAll('.stat-number').forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target')) || 0;
                    animateCounter(stat, target);
                });
            } else {
                // Use Intersection Observer for when they scroll into view
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.querySelectorAll('.stat-number').forEach(stat => {
                                const target = parseInt(stat.getAttribute('data-target')) || 0;
                                animateCounter(stat, target);
                            });
                            
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.5 });

                observer.observe(statsContainer);
            }
        }
    }

    // ============================================
    // 7. FORM HANDLING (Secure)
    // ============================================

    /**
     * Initialize contact form with validation and submission handling
     */
    function initContactForm() {
        if (!elements.contactForm) return;

        elements.contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(elements.contactForm);
            const submitButton = elements.contactForm.querySelector('button[type="submit"]');
            const formStatus = elements.formStatus;

            // Reset status
            resetFormStatus();

            // Validate form
            const validationErrors = validateContactForm(formData);
            
            if (validationErrors.length > 0) {
                showFormError(validationErrors[0]);
                return;
            }

            // Show loading state
            setLoadingState(true, submitButton);

            try {
                // Simulate API call (replace with actual backend endpoint or Formspree)
                await simulateApiCall(formData);
                
                // Success
                showFormSuccess('Thank you for your message! I\'ll get back to you soon.');
                elements.contactForm.reset();
                
            } catch (error) {
                // Error handling
                console.error('Form submission error:', error);
                showFormError('Sorry, there was an error sending your message. Please try again later.');
            } finally {
                setLoadingState(false, submitButton);
            }
        });

        // Real-time validation on input blur
        const inputs = elements.contactForm.querySelectorAll('input[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateInputField(input);
            });

            input.addEventListener('input', () => {
                // Clear error state when user starts typing
                if (input.getAttribute('aria-invalid') === 'true') {
                    clearInputError(input);
                }
            });
        });
    }

    /**
     * Validate contact form fields
     */
    function validateContactForm(formData) {
        const errors = [];
        
        // Name validation
        const name = formData.get('name');
        if (!name || name.trim().length < 2) {
            errors.push('Please enter your full name.');
        }

        // Email validation
        const email = formData.get('email');
        if (!isValidEmail(email)) {
            errors.push('Please enter a valid email address.');
        }

        // Message validation
        const message = formData.get('message');
        if (!message || message.trim().length < 10) {
            errors.push('Message must be at least 10 characters long.');
        }

        return errors;
    }

    /**
     * Validate individual input field
     */
    function validateInputField(input) {
        const name = input.getAttribute('name');
        let isValid = true;

        if (name === 'name') {
            const value = input.value.trim();
            if (value.length < 2) {
                showErrorState(input, 'Name must be at least 2 characters.');
                isValid = false;
            } else {
                clearErrorState(input);
            }
        } else if (name === 'email') {
            const value = input.value.trim();
            if (!isValidEmail(value)) {
                showErrorState(input, 'Please enter a valid email address.');
                isValid = false;
            } else {
                clearErrorState(input);
            }
        } else if (name === 'message') {
            const value = input.value.trim();
            if (value.length < 10) {
                showErrorState(input, 'Message must be at least 10 characters.');
                isValid = false;
            } else {
                clearErrorState(input);
            }
        }

        return isValid;
    }

    /**
     * Show error state for input field
     */
    function showErrorState(input, message) {
        input.setAttribute('aria-invalid', 'true');
        
        // Add visual feedback
        const errorMessage = document.createElement('span');
        errorMessage.className = 'form-error';
        errorMessage.textContent = message;
        errorMessage.style.cssText = `
            display: block;
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            background-color: rgba(239, 68, 68, 0.1);
            padding: 0.25rem 0.5rem;
            border-radius: 0.375rem;
        `;

        // Check for existing error element
        const parentElement = input.parentElement;
        let errorContainer = parentElement.querySelector('.form-error');
        
        if (!errorContainer) {
            // Create proper form group wrapper with label and input
            const wrapper = document.createElement('div');
            wrapper.className = 'form-group';
            wrapper.style.position = 'relative';
            
            // Move label and input to new wrapper
            const label = input.previousElementSibling;
            if (label) {
                wrapper.appendChild(label);
            }
            wrapper.appendChild(input);
            
            input.parentElement.replaceWith(wrapper);
            parentElement = wrapper;
        }
        
        if (errorContainer) {
            errorContainer.textContent = message;
        } else {
            // Fallback: show inline error below input
            const existingError = input.parentElement.querySelector('.form-error');
            if (!existingError) {
                const newError = document.createElement('span');
                newError.className = 'error-message';
                newError.textContent = message;
                newError.style.cssText = `
                    display: block;
                    color: #ef4444;
                    font-size: 0.875rem;
                    margin-top: 0.25rem;
                    background-color: rgba(239, 68, 68, 0.1);
                    padding: 0.25rem 0.5rem;
                    border-radius: 0.375rem;
                `;
                input.parentElement.appendChild(newError);
            } else {
                existingError.textContent = message;
            }
        }
    }

    /**
     * Clear error state for input field
     */
    function clearInputError(input) {
        input.setAttribute('aria-invalid', 'false');
        
        const errorContainer = input.parentElement.querySelector('.form-error');
        if (errorContainer) {
            errorContainer.remove();
        }

        // Remove any inline error elements
        const existingError = input.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    /**
     * Reset form status display
     */
    function resetFormStatus() {
        if (elements.formStatus) {
            elements.formStatus.className = 'form-status';
            elements.formStatus.textContent = '';
        }
    }

    /**
     * Show success message
     */
    function showFormSuccess(message) {
        if (elements.formStatus) {
            elements.formStatus.className = 'form-status success';
            elements.formStatus.textContent = message;
        }
    }

    /**
     * Show error message
     */
    function showFormError(message) {
        if (elements.formStatus) {
            elements.formStatus.className = 'form-status error';
            elements.formStatus.textContent = message;
        }
    }

    /**
     * Set loading state for submit button
     */
    function setLoadingState(isLoading, button) {
        if (!button) return;

        const originalText = button.innerHTML;
        
        if (isLoading) {
            button.classList.add('loading');
            button.disabled = true;
            
            // Add spinner
            const spinner = document.createElement('span');
            spinner.className = 'spinner';
            button.insertBefore(spinner, button.firstChild);
        } else {
            button.classList.remove('loading');
            button.disabled = false;
            
            // Remove spinner and restore text
            const spinner = button.querySelector('.spinner');
            if (spinner) {
                spinner.remove();
            }
            
            button.innerHTML = originalText;
        }
    }

    /**
     * Simulate API call (replace with actual backend integration or Formspree)
     */
    function simulateApiCall(formData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate success 95% of the time
                if (Math.random() > 0.05) {
                    resolve({ success: true });
                } else {
                    reject(new Error('Network error'));
                }
            }, 1500);
        });
    }

    // ============================================
    // 8. CERTIFICATIONS & AWARDS DISPLAY (Optional Modal)
    // ============================================

    /**
     * Create and display certifications section
     */
    function initCertificationsDisplay() {
        const heroSection = document.querySelector('.hero-section');
        
        if (heroSection && config.certifications.length > 0) {
            // Add certifications badge to hero section
            const certificationsContainer = document.createElement('div');
            certificationsContainer.className = 'certifications-badge';
            certificationsContainer.style.cssText = `
                position: absolute;
                bottom: 30px;
                right: 40px;
                background-color: rgba(15, 23, 42, 0.9);
                padding: var(--spacing-md) var(--spacing-lg);
                border-radius: var(--radius-lg);
                border: 1px solid var(--color-border);
                max-width: 300px;
            `;

            const badgeTitle = document.createElement('h4');
            badgeTitle.textContent = 'Certifications';
            badgeTitle.style.cssText = `
                color: var(--color-primary-light);
                margin-bottom: var(--spacing-sm);
                font-size: 1rem;
            `;

            const certificationsList = document.createElement('ul');
            certificationsList.className = 'certifications-list';
            certificationsList.style.cssText = 'list-style: none; padding: 0; margin: 0;';

            config.certifications.forEach(cert => {
                const li = document.createElement('li');
                li.textContent = cert;
                li.style.cssText = `
                    color: var(--color-text-secondary);
                    font-size: 0.8125rem;
                    padding: var(--spacing-xs) 0;
                    border-bottom: 1px solid var(--color-border-light);
                `;
                certificationsList.appendChild(li);
            });

            certificationsContainer.appendChild(badgeTitle);
            certificationsContainer.appendChild(certificationsList);
            heroSection.appendChild(certificationsContainer);
        }
    }

    /**
     * Create and display awards section
     */
    function initAwardsDisplay() {
        const aboutContent = document.querySelector('.about-content');
        
        if (aboutContent && config.awards.length > 0) {
            // Add awards container after stats
            const awardsContainer = document.createElement('div');
            awardsContainer.className = 'awards-container';
            awardsContainer.style.cssText = `
                margin-top: var(--spacing-2xl);
                padding: var(--spacing-lg);
                background-color: rgba(99, 102, 241, 0.05);
                border-radius: var(--radius-lg);
                border-left: 4px solid var(--color-primary);
            `;

            const awardsTitle = document.createElement('h3');
            awardsTitle.textContent = 'Corporate Recognition';
            awardsTitle.style.cssText = `
                color: var(--color-text-primary);
                margin-bottom: var(--spacing-md);
                font-size: 1.25rem;
            `;

            const awardsList = document.createElement('ul');
            awardsList.className = 'awards-list';
            awardsList.style.cssText = 'list-style: none; padding: 0; margin: 0;';

            config.awards.forEach(award => {
                const li = document.createElement('li');
                li.textContent = award;
                li.style.cssText = `
                    color: var(--color-text-secondary);
                    font-size: 0.9375rem;
                    padding: var(--spacing-sm) 0;
                    border-bottom: 1px solid rgba(99, 102, 241, 0.2);
                `;
                awardsList.appendChild(li);
            });

            awardsContainer.appendChild(awardsTitle);
            awardsContainer.appendChild(awardsList);
            
            // Insert after stats container
            const statsContainer = document.querySelector('.stats-container');
            if (statsContainer) {
                statsContainer.parentNode.insertBefore(awardsContainer, statsContainer.nextSibling);
            } else {
                aboutContent.appendChild(awardsContainer);
            }
        }
    }

    // ============================================
    // 9. CURSOR GLOW EFFECT (Optional Fun Feature)
    // ============================================

    /**
     * Initialize cursor glow effect
     */
    function initCursorGlow() {
        const glow = document.createElement('div');
        glow.className = 'cursor-glow';
        document.body.appendChild(glow);

        if ('mousemove' in window) {
            let mouseX = 0;
            let mouseY = 0;
            
            // Smooth cursor follow with lag
            function updateGlowPosition() {
                const targetX = mouseX - window.innerWidth / 2;
                const targetY = mouseY - window.innerHeight / 2;
                
                glow.style.transform = `translate(${targetX}px, ${targetY}px)`;
                
                requestAnimationFrame(updateGlowPosition);
            }

            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });

            updateGlowPosition();
        }
    }

    // ============================================
    // 10. PERFORMANCE OPTIMIZATION
    // ============================================

    /**
     * Lazy load images when they come into view
     */
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // Load image from data-src to src
                        const src = img.getAttribute('data-src');
                        if (src) {
                            img.setAttribute('src', src);
                            img.removeAttribute('data-src');
                            
                            // Add fade-in animation
                            img.style.opacity = '0';
                            img.style.transition = 'opacity 0.5s ease';
                            
                            setTimeout(() => {
                                img.style.opacity = '1';
                            }, 100);

                            imageObserver.unobserve(img);
                        }
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    /**
     * Optimize scroll performance by reducing event listeners
     */
    function optimizeScrollPerformance() {
        // Use passive listeners for scroll events
        window.addEventListener('scroll', throttle(() => {}, 16), { passive: true });
        
        // Debounce resize events
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                // Handle resize logic here
            }, 250);
        });
    }

    // ============================================
    // 11. ACCESSIBILITY ENHANCEMENTS
    // ============================================

    /**
     * Add keyboard navigation improvements
     */
    function initAccessibility() {
        // Trap focus in mobile menu when open
        if (elements.navMenu) {
            elements.navMenu.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    const focusableElements = elements.navMenu.querySelectorAll(
                        'a[href], button, input, textarea'
                    );
                    
                    if (focusableElements.length > 0) {
                        const firstElement = focusableElements[0];
                        const lastElement = focusableElements[focusableElements.length - 1];

                        if (e.shiftKey && document.activeElement !== lastElement) {
                            e.preventDefault();
                            lastElement.focus();
                        } else if (!e.shiftKey && document.activeElement !== firstElement) {
                            e.preventDefault();
                            firstElement.focus();
                        }
                    }
                }
            });
        }

        // Add skip link functionality
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) {
            skipLink.addEventListener('click', () => {
                const mainContent = document.getElementById('main-content');
                if (mainContent) {
                    mainContent.setAttribute('tabindex', '-1');
                    mainContent.focus();
                }
            });
        }

        // Announce form status changes to screen readers
        if (elements.formStatus) {
            elements.formStatus.addEventListener('change', () => {
                const ariaLiveRegion = document.querySelector('[aria-live="polite"]');
                if (ariaLiveRegion) {
                    ariaLiveRegion.textContent = elements.formStatus.textContent;
                }
            });
        }
    }

    // ============================================
    // 12. INITIALIZATION
    // ============================================

    /**
     * Initialize all functionality when DOM is ready
     */
    function init() {
        try {
            console.log('🚀 Portfolio initialized successfully for Anup Dakua');
            
            // Initialize core features
            initNavigation();
            initScrollAnimations();
            initStatsAnimation();
            initStats();
            initContactForm();
            
            // Optional features (can be disabled)
            if (typeof window !== 'undefined' && !window.noCursorGlow) {
                initCursorGlow();
            }

            // Add certifications and awards display
            initCertificationsDisplay();
            initAwardsDisplay();
            
            // Performance optimizations
            optimizeScrollPerformance();
            
            // Accessibility enhancements
            initAccessibility();
            
            // Fallback: Animate stats on page load if needed
            animateStatsOnLoad();
            
            console.log('✅ All features initialized for Anup Dakua');
            
            // Debug: Log stats container info
            const statsContainer = document.querySelector('.stats-container');
            if (statsContainer) {
                console.log('📊 Stats container found:', statsContainer);
                console.log('📊 Stats numbers count:', statsContainer.querySelectorAll('.stat-number').length);
                
                // Check each stat's target value
                statsContainer.querySelectorAll('.stat-number').forEach((stat, index) => {
                    const target = parseInt(stat.getAttribute('data-target')) || 0;
                    console.log(`📊 Stat ${index + 1}: data-target="${target}"`);
                });
            }
        } catch (error) {
            console.error('❌ Initialization error:', error);
        }
    }

    // ============================================
    // 13. ERROR HANDLING & FALLBACKS
    // ============================================

    /**
     * Handle missing elements gracefully
     */
    function handleMissingElements() {
        const missingElements = [];
        
        if (!elements.header) missingElements.push('header');
        if (!elements.contactForm) missingElements.push('contact form');
        
        if (missingElements.length > 0) {
            console.warn(`⚠️ Missing elements: ${missingElements.join(', ')}`);
        }
    }

    /**
     * Handle browser compatibility issues
     */
    function handleBrowserCompatibility() {
        // Check for IntersectionObserver support
        if (!('IntersectionObserver' in window)) {
            console.warn('⚠️ IntersectionObserver not supported. Scroll animations disabled.');
            
            // Show all elements immediately as fallback
            const animatedElements = document.querySelectorAll('.project-card, .skill-category');
            animatedElements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        }

        // Check for CSS custom properties support
        if (!('CSS' in window) || !window.CSS.supports('color', 'var(--test)')) {
            console.warn('⚠️ CSS custom properties not supported. Using fallback styles.');
        }
    }

    /**
     * Main initialization function
     */
    function main() {
        handleMissingElements();
        handleBrowserCompatibility();
        
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
        } else {
            init();
        }
    }

    // ============================================
    // 14. EXPOSED FUNCTIONS (For debugging)
    // ============================================

    /**
     * Expose functions to window for debugging
     */
    if (typeof window !== 'undefined') {
        window.Portfolio = {
            config,
            sanitizeInput,
            isValidEmail,
            isValidPhone,
            validateContactForm,
            certifications: config.certifications,
            awards: config.awards
        };
        
        console.log('📦 Portfolio API exposed:', Object.keys(window.Portfolio));
    }

    // ============================================
    // 15. RUN INITIALIZATION
    // ============================================

    main();

})();