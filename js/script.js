// ====================
// DOM READY
// ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPortfolio();
    setupThemeToggle();
    setupMobileMenu();
    setupSmoothScrolling();
    setupProjectFiltering();
    setupSkillBars();
    setupTypingEffect();
    setupCounters();
    setupModals();
    setupForms();
    setupBackToTop();
    setupScrollAnimations();
    setupNotifications();
    
    // Show loading animation
    setTimeout(() => {
        document.querySelector('.loading')?.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 800);
});

// ====================
// INITIALIZATION
// ====================
function initPortfolio() {
    console.log('🚀 Ramlie Sarmiento Portfolio - Enhanced Version');
    console.log('🎨 Designed for Maximum Client Impact');
    
    // Set current year in footer
    const year = new Date().getFullYear();
    document.querySelectorAll('.current-year').forEach(el => {
        el.textContent = year;
    });
    
    // Add loading screen
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading';
    loadingScreen.innerHTML = '<div class="loader"></div>';
    document.body.prepend(loadingScreen);
    document.body.style.overflow = 'hidden';
}

// ====================
// THEME TOGGLE
// ====================
function setupThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.getElementById('themeIcon');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Set initial theme
    const savedTheme = localStorage.getItem('theme') || (prefersDark.matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Toggle theme
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add animation class
        document.body.classList.add('theme-changing');
        setTimeout(() => {
            document.body.classList.remove('theme-changing');
        }, 300);
    });
    
    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
    
    // Listen for system theme changes
    prefersDark.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            updateThemeIcon(newTheme);
        }
    });
}

// ====================
// MOBILE MENU
// ====================
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-menu') && navLinks.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// ====================
// SMOOTH SCROLLING
// ====================
function setupSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                // Close mobile menu if open
                const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
                const navLinks = document.querySelector('.nav-links');
                if (mobileMenuBtn && mobileMenuBtn.classList.contains('active')) {
                    mobileMenuBtn.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                // Calculate position
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                // Smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(href);
            }
        });
    });
    
    // Button event listeners
    const viewProjectsBtn = document.getElementById('viewProjectsBtn');
    if (viewProjectsBtn) {
        viewProjectsBtn.addEventListener('click', () => {
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    const downloadCVBtn = document.getElementById('downloadCVBtn');
    if (downloadCVBtn) {
        downloadCVBtn.addEventListener('click', () => {
            showNotification('📄 CV download would start here. In a real implementation, this would download a PDF file.');
            
            // Simulate download delay
            setTimeout(() => {
                showNotification('✅ CV downloaded successfully!');
            }, 1000);
        });
    }
    
    const viewAllProjects = document.getElementById('viewAllProjects');
    if (viewAllProjects) {
        viewAllProjects.addEventListener('click', () => {
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    const hireBtn = document.getElementById('hireBtn');
    if (hireBtn) {
        hireBtn.addEventListener('click', () => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Update active nav link on scroll
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const sections = document.querySelectorAll('section[id]');
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            
            updateActiveNavLink('#' + current);
        }, 100);
    });
    
    function updateActiveNavLink(href) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === href) {
                link.classList.add('active');
            }
        });
    }
}

// ====================
// PROJECT FILTERING
// ====================
function setupProjectFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Filter projects with animation
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
            
            // Show notification
            if (filterValue === 'all') {
                showNotification('👁️ Showing all projects');
            } else {
                showNotification(`🔍 Filtering ${filterValue} projects`);
            }
        });
    });
}

// ====================
// SKILL BARS ANIMATION
// ====================
function setupSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const isVisible = rect.top <= window.innerHeight * 0.8;
            
            if (isVisible && !bar.hasAttribute('data-animated')) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
                bar.setAttribute('data-animated', 'true');
                
                // Add celebration for high skills
                if (parseInt(width) >= 90) {
                    bar.parentElement.style.setProperty('--primary', '#10B981');
                }
            }
        });
    }
    
    // Initial check
    animateSkillBars();
    
    // Check on scroll
    window.addEventListener('scroll', animateSkillBars);
    
    // Intersection Observer for better performance
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// ====================
// TYPING EFFECT
// ====================
function setupTypingEffect() {
    const typingElement = document.getElementById('typingText');
    if (!typingElement) return;
    
    const roles = ['Web Developer', 'UI/UX Designer', 'Problem Solver', 'Digital Creator'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing after a delay
    setTimeout(type, 1000);
}

// ====================
// COUNTER ANIMATION
// ====================
function setupCounters() {
    const counters = document.querySelectorAll('.stat h3');
    
    function animateCounters() {
        counters.forEach(counter => {
            const rect = counter.getBoundingClientRect();
            const isVisible = rect.top <= window.innerHeight * 0.8;
            
            if (isVisible && !counter.hasAttribute('data-animated')) {
                const text = counter.textContent;
                const target = parseInt(text.replace('+', '').replace('%', ''));
                const suffix = text.includes('%') ? '%' : '+';
                const increment = target / 100;
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current) + suffix;
                        setTimeout(updateCounter, 20);
                    } else {
                        counter.textContent = target + suffix;
                        counter.setAttribute('data-animated', 'true');
                    }
                };
                
                updateCounter();
            }
        });
    }
    
    // Initial check
    animateCounters();
    
    // Check on scroll
    window.addEventListener('scroll', animateCounters);
}

// ====================
// MODALS
// ====================
function setupModals() {
    // Project modals
    const projectCards = document.querySelectorAll('.project-card');
    const projectModal = document.getElementById('projectModal');
    
    // Project data
    const projects = {
        1: {
            title: "Nexus E-commerce Platform",
            description: "A revolutionary e-commerce platform with AR product preview, AI recommendations, and seamless checkout experience. Built with cutting-edge technologies for maximum performance and scalability.",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
            tags: ["React", "Node.js", "MongoDB", "Stripe", "Redis", "Docker"],
            features: [
                "AR product visualization with WebGL",
                "AI-powered recommendation engine",
                "Real-time inventory management",
                "Multi-currency & multi-language support",
                "Progressive Web App capabilities",
                "Advanced analytics dashboard"
            ],
            technologies: [
                "Frontend: React, Redux, Three.js, WebGL",
                "Backend: Node.js, Express, MongoDB",
                "Services: Redis, Docker, AWS, Stripe API"
            ],
            demo: "#",
            github: "#"
        },
        2: {
            title: "Finance Analytics Dashboard",
            description: "Advanced financial data visualization platform with real-time analytics, predictive modeling, and interactive reporting tools for informed decision making.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80",
            tags: ["D3.js", "React", "Python", "Machine Learning"],
            features: [
                "Real-time data streaming & visualization",
                "Predictive analytics with ML models",
                "Interactive financial modeling",
                "Custom reporting & export tools",
                "Multi-user collaboration",
                "Secure data encryption"
            ],
            technologies: [
                "Frontend: React, D3.js, Chart.js, Material-UI",
                "Backend: Python, FastAPI, PostgreSQL",
                "AI/ML: TensorFlow, Scikit-learn"
            ],
            demo: "#",
            github: "#"
        }
    };
    
    // Add click event to each project card
    projectCards.forEach((card, index) => {
        const projectLink = card.querySelector('.project-link');
        if (projectLink) {
            projectLink.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = index + 1;
                const data = projects[projectId];
                
                if (data && projectModal) {
                    openProjectModal(data);
                }
            });
        }
        
        // Also open modal when clicking project image
        const projectImage = card.querySelector('.project-image');
        if (projectImage) {
            projectImage.addEventListener('click', () => {
                const projectId = index + 1;
                const data = projects[projectId];
                
                if (data && projectModal) {
                    openProjectModal(data);
                }
            });
        }
    });
    
    function openProjectModal(data) {
        const modalTitle = document.getElementById('modalProjectTitle');
        const modalImage = document.getElementById('modalProjectImage');
        const modalDescription = document.getElementById('modalProjectDescription');
        const modalTags = document.getElementById('modalProjectTags');
        const modalFeatures = document.getElementById('modalProjectFeatures');
        const modalLiveDemo = document.getElementById('modalLiveDemo');
        const modalGithub = document.getElementById('modalGithub');
        
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalImage) {
            modalImage.src = data.image;
            modalImage.alt = data.title;
        }
        if (modalDescription) modalDescription.textContent = data.description;
        
        if (modalTags) {
            modalTags.innerHTML = '';
            data.tags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = 'tag';
                tagElement.textContent = tag;
                modalTags.appendChild(tagElement);
            });
        }
        
        if (modalFeatures) {
            modalFeatures.innerHTML = '';
            data.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                modalFeatures.appendChild(li);
            });
        }
        
        if (modalLiveDemo) modalLiveDemo.href = data.demo;
        if (modalGithub) modalGithub.href = data.github;
        
        projectModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    // Hire modal
    const hireModal = document.getElementById('hireModal');
    const hireBtn = document.getElementById('hireBtn');
    
    if (hireBtn && hireModal) {
        hireBtn.addEventListener('click', () => {
            hireModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close modals
    const closeButtons = document.querySelectorAll('.close-modal');
    const modals = document.querySelectorAll('.modal');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            modals.forEach(modal => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        });
    });
    
    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.style.display === 'flex') {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        }
    });
}

// ====================
// FORM HANDLING
// ====================
function setupForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name') || 'Guest';
            const email = formData.get('email') || 'Not provided';
            const subject = formData.get('subject') || 'No subject';
            const message = formData.get('message') || 'No message';
            
            // Simulate API call
            simulateFormSubmission(() => {
                showNotification(`✅ Thank you, ${name}! I'll get back to you within 24 hours.`);
                this.reset();
            });
        });
    }
    
    // Hire form
    const hireForm = document.getElementById('hireForm');
    if (hireForm) {
        hireForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name') || 'Guest';
            const projectType = this.querySelector('select').value || 'Not specified';
            
            // Simulate API call
            simulateFormSubmission(() => {
                showNotification(`🚀 Project request received! I'll send you a proposal for ${projectType} within 24 hours.`);
                this.reset();
                document.getElementById('hireModal').style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (validateEmail(email)) {
                showNotification(`📬 Thanks for subscribing! Updates will be sent to ${email}`);
                this.reset();
            } else {
                showNotification('⚠️ Please enter a valid email address', 'warning');
            }
        });
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function simulateFormSubmission(callback) {
        // Show loading state
        const submitButton = document.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;
        
        // Simulate network delay
        setTimeout(() => {
            callback();
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 1500);
    }
}

// ====================
// BACK TO TOP
// ====================
function setupBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    function toggleBackToTop() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', toggleBackToTop);
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Initial check
    toggleBackToTop();
}

// ====================
// SCROLL ANIMATIONS
// ====================
function setupScrollAnimations() {
    // Animate navbar on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Add fade-in animations to elements
    const animateElements = document.querySelectorAll('.skill-category, .project-card, .timeline-content, .contact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// ====================
// NOTIFICATION SYSTEM
// ====================
function setupNotifications() {
    const notificationContainer = document.createElement('div');
    notificationContainer.id = 'notification-container';
    document.body.appendChild(notificationContainer);
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = '✅';
    if (type === 'warning') icon = '⚠️';
    if (type === 'error') icon = '❌';
    
    notification.innerHTML = `
        <div class="notification-content">
            <span>${icon}</span>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 32px;
        background: var(--gradient-primary);
        color: white;
        padding: 16px 24px;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 1000;
        transform: translateX(120%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    if (type === 'warning') {
        notification.style.background = 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)';
    }
    if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)';
    }
    
    document.getElementById('notification-container').appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ====================
// PERFORMANCE OPTIMIZATION
// ====================
// Debounce function for scroll events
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

// Throttle function for resize events
function throttle(func, limit) {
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
}

// ====================
// ADDITIONAL ENHANCEMENTS
// ====================
// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Focus trap for modals
    if (document.querySelector('.modal[style*="flex"]')) {
        const modal = document.querySelector('.modal[style*="flex"]');
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    }
});

// Add print styles
const printStyle = document.createElement('style');
printStyle.textContent = `
    @media print {
        .navbar, .hero-actions, .projects-filter, .section-footer, .footer, .back-to-top {
            display: none !important;
        }
        
        body {
            color: #000 !important;
            background: #fff !important;
        }
        
        section {
            padding: 40px 0 !important;
            page-break-inside: avoid;
        }
        
        a {
            color: #000 !important;
            text-decoration: none !important;
        }
        
        .gradient-text {
            color: #2563EB !important;
            -webkit-text-fill-color: #2563EB !important;
        }
    }
`;
document.head.appendChild(printStyle);

// Add service worker for PWA capabilities (simulated)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        console.log('Service Worker capability detected');
        // In a real implementation, you would register a service worker here
    });
}

// Add viewport units fix for mobile
function setViewportHeight() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('resize', throttle(setViewportHeight, 100));
setViewportHeight();

console.log('✨ Portfolio Enhanced Successfully!');