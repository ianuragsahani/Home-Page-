// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeTabs();
    initializeCarousels();
    initializeHoverEffects();
    initializeSmoothScrolling();
    initializeImageLoading();
});

// Image Loading and Error Handling
function initializeImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Ensure images are always visible
        img.style.opacity = '1';
        
        img.addEventListener('error', function() {
            console.error('Failed to load image:', this.src);
            // Add fallback styling for failed images
            this.style.opacity = '0.5';
            this.style.filter = 'grayscale(100%)';
        });
    });
}

// Tab Switching Functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Add smooth transition effect
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// Carousel Functionality
function initializeCarousels() {
    const sections = document.querySelectorAll('.content-section');
    
    sections.forEach(section => {
        const grid = section.querySelector('.content-grid');
        const leftButton = section.querySelector('.control-button:first-child');
        const rightButton = section.querySelector('.control-button:last-child');
        const indicators = section.querySelectorAll('.indicator');
        
        if (grid && leftButton && rightButton) {
            let currentIndex = 0;
            const cards = grid.querySelectorAll('.content-card');
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, cards.length - cardsPerView);
            
            // Left button click
            leftButton.addEventListener('click', function() {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                }
            });
            
            // Right button click
            rightButton.addEventListener('click', function() {
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateCarousel();
                }
            });
            
            // Indicator clicks
            indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', function() {
                    currentIndex = index;
                    updateCarousel();
                });
            });
            
            function updateCarousel() {
                // Calculate card width and gap
                const cardWidth = 100 / cardsPerView;
                const gap = 20; // 20px gap
                const gapPercentage = (gap / grid.offsetWidth) * 100;
                const translateX = -currentIndex * (cardWidth + gapPercentage);
                
                grid.style.transform = `translateX(${translateX}%)`;
                grid.style.transition = 'transform 0.3s ease';
                
                // Update indicators
                indicators.forEach((indicator, index) => {
                    indicator.classList.toggle('active', index === currentIndex);
                });
                
                // Update button states
                leftButton.style.opacity = currentIndex === 0 ? '0.5' : '1';
                rightButton.style.opacity = currentIndex === maxIndex ? '0.5' : '1';
                leftButton.style.cursor = currentIndex === 0 ? 'not-allowed' : 'pointer';
                rightButton.style.cursor = currentIndex === maxIndex ? 'not-allowed' : 'pointer';
            }
            
            // Initialize carousel state
            updateCarousel();
            
            // Update on window resize
            window.addEventListener('resize', updateCarousel);
        }
    });
}

// Get number of cards per view based on screen size
function getCardsPerView() {
    const width = window.innerWidth;
    if (width < 480) return 1;
    if (width < 768) return 2;
    if (width < 1024) return 3;
    if (width < 1440) return 4;
    return 5;
}

// Hover Effects
function initializeHoverEffects() {
    // Content card hover effects
    const contentCards = document.querySelectorAll('.content-card');
    
    contentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.4)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-2px)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Play Button Functionality
document.addEventListener('DOMContentLoaded', function() {
    const playButton = document.querySelector('.play-button');
    
    if (playButton) {
        playButton.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Simulate play action (you can replace this with actual video player logic)
            console.log('Playing content...');
            
            // Show a simple notification
            showNotification('Starting playback...');
        });
    }
});

// CTA Button Functionality
document.addEventListener('DOMContentLoaded', function() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Simulate signup action
            console.log('Starting free trial...');
            
            // Show a simple notification
            showNotification('Redirecting to signup...');
        });
    }
});

// Notification System
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #FDC33B;
        color: #000000;
        padding: 12px 20px;
        border-radius: 8px;
        font-family: 'Manrope', sans-serif;
        font-weight: 600;
        font-size: 14px;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchButton = document.querySelector('.icon-button img[src*="search"]').parentElement;
    
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            // Simulate search action
            console.log('Opening search...');
            showNotification('Search feature coming soon!');
        });
    }
});

// Social Media Buttons
document.addEventListener('DOMContentLoaded', function() {
    const socialButtons = document.querySelectorAll('.social-button');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.querySelector('img').alt.toLowerCase();
            console.log(`Opening ${platform}...`);
            showNotification(`Opening ${platform}...`);
        });
    });
});

// Footer Links
document.addEventListener('DOMContentLoaded', function() {
    const footerLinks = document.querySelectorAll('.footer-links a, .footer-section > a, .footer-bottom-links a');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent;
            console.log(`Navigating to ${linkText}...`);
            showNotification(`Navigating to ${linkText}...`);
        });
    });
});

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // Escape key to close any open modals or notifications
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });
    }
    
    // Arrow keys for carousel navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeSection = document.querySelector('.content-section:hover');
        if (activeSection) {
            const button = e.key === 'ArrowLeft' 
                ? activeSection.querySelector('.control-button:first-child')
                : activeSection.querySelector('.control-button:last-child');
            
            if (button) {
                button.click();
            }
        }
    }
});

// Resize Handler
window.addEventListener('resize', function() {
    // Recalculate carousel positions on resize
    const sections = document.querySelectorAll('.content-section');
    
    sections.forEach(section => {
        const grid = section.querySelector('.content-grid');
        if (grid) {
            grid.style.transform = 'translateX(0)';
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe content sections for fade-in animation
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.content-section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Performance Optimization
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

// Debounced resize handler
const debouncedResize = debounce(function() {
    // Recalculate layouts
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        const grid = section.querySelector('.content-grid');
        if (grid) {
            grid.style.transform = 'translateX(0)';
        }
    });
}, 250);

window.addEventListener('resize', debouncedResize);
