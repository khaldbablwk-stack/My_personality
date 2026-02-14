/* ============================================
   MYSTERY PERSONA - INTERACTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    
    if (!isTouchDevice) {
        initCustomCursor();
    }
    
    initRippleEffects();
    initMagneticButtons();
    initHoverEffects();
    initFocusStates();
    initTiltEffect();
});

/* ============================================
   CUSTOM CURSOR - PREMIUM
   ============================================ */
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');
    
    if (!cursor || !cursorDot) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;
    let rafId = null;
    let isMoving = false;
    let inactivityTimeout = null;
    
    const updateMousePosition = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isMoving) {
            isMoving = true;
            animateCursor();
        }
        
        // Reset inactivity timeout
        clearTimeout(inactivityTimeout);
        inactivityTimeout = setTimeout(() => {
            isMoving = false;
        }, 100);
    };
    
    const animateCursor = () => {
        if (!isMoving) return;
        
        // Smooth interpolation for outer cursor
        cursorX += (mouseX - cursorX) * 0.12;
        cursorY += (mouseY - cursorY) * 0.12;
        
        // Faster interpolation for dot
        dotX += (mouseX - dotX) * 0.35;
        dotY += (mouseY - dotY) * 0.35;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        cursorDot.style.left = `${dotX}px`;
        cursorDot.style.top = `${dotY}px`;
        
        rafId = requestAnimationFrame(animateCursor);
    };
    
    document.addEventListener('mousemove', updateMousePosition, { passive: true });
    
    // Hover effects for interactive elements
    const interactiveElements = document.querySelectorAll(
        'a, button, .glass-card, .hobby-card, .like-card, .dislike-card, .food-card, .social-link, .phobia-card'
    );
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
        
        el.addEventListener('mousedown', () => {
            cursor.classList.add('click');
        });
        
        el.addEventListener('mouseup', () => {
            cursor.classList.remove('click');
        });
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorDot.style.opacity = '1';
    });
}

/* ============================================
   RIPPLE EFFECTS - PREMIUM
   ============================================ */
function initRippleEffects() {
    const rippleElements = document.querySelectorAll(
        '.nav-link, .mobile-nav-link, .social-link, .scroll-top-btn, .hobby-card, .like-card, .dislike-card, .food-card'
    );
    
    rippleElements.forEach(el => {
        // Ensure element has relative positioning
        const computedStyle = window.getComputedStyle(el);
        if (computedStyle.position === 'static') {
            el.style.position = 'relative';
        }
        el.style.overflow = 'hidden';
        
        el.addEventListener('click', (e) => {
            createRipple(e, el);
        });
    });
}

function createRipple(e, element) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.5;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssContent = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
        transform: scale(0);
        animation: ripple-expand 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        pointer-events: none;
        z-index: 10;
    `;
    
    // Add ripple styles if not already added
    if (!document.getElementById('ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple-expand {
                to {
                    transform: scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 700);
}

/* ============================================
   MAGNETIC BUTTONS
   ============================================ */
function initMagneticButtons() {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;
    
    const magneticElements = document.querySelectorAll('.social-link, .scroll-top-btn');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const strength = 0.25;
            el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
}

/* ============================================
   HOVER EFFECTS - PREMIUM
   ============================================ */
function initHoverEffects() {
    // Glass cards enhanced hover
    const glassCards = document.querySelectorAll('.glass-card');
    
    glassCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = `
                0 25px 70px rgba(0, 0, 0, 0.5),
                0 0 50px rgba(0, 212, 255, 0.15)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = 'none';
        });
    });
    
    // Hobby cards icon animation
    const hobbyCards = document.querySelectorAll('.hobby-card');
    
    hobbyCards.forEach(card => {
        const icon = card.querySelector('.hobby-icon');
        
        card.addEventListener('mouseenter', () => {
            if (icon) {
                icon.style.transform = 'scale(1.12) rotate(10deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Like cards icon animation
    const likeCards = document.querySelectorAll('.like-card');
    
    likeCards.forEach(card => {
        const icon = card.querySelector('.like-icon');
        
        card.addEventListener('mouseenter', () => {
            if (icon) {
                icon.style.transform = 'scale(1.18) rotate(-8deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Dislike cards shake effect
    const dislikeCards = document.querySelectorAll('.dislike-card');
    
    dislikeCards.forEach(card => {
        const icon = card.querySelector('.dislike-icon');
        
        card.addEventListener('mouseenter', () => {
            if (icon) {
                icon.style.animation = 'shake-subtle 0.5s ease-in-out';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (icon) {
                icon.style.animation = 'none';
            }
        });
    });
    
    // Food cards emoji bounce
    const foodCards = document.querySelectorAll('.food-card');
    
    foodCards.forEach(card => {
        const emoji = card.querySelector('.food-emoji');
        
        card.addEventListener('mouseenter', () => {
            if (emoji) {
                emoji.style.transform = 'scale(1.25) rotate(15deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (emoji) {
                emoji.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const icon = link.querySelector('i');
        
        link.addEventListener('mouseenter', () => {
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(8deg)';
                icon.style.color = 'var(--accent-cyan)';
            }
        });
        
        link.addEventListener('mouseleave', () => {
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.color = '';
            }
        });
    });
    
    // Phobia cards glow effect
    const phobiaCards = document.querySelectorAll('.phobia-card');
    
    phobiaCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 20px 60px rgba(168, 85, 247, 0.3)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = 'none';
        });
    });
}

/* ============================================
   FOCUS STATES - ACCESSIBILITY
   ============================================ */
function initFocusStates() {
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(el => {
        el.addEventListener('focus', () => {
            el.style.outline = 'none';
            el.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.5)';
        });
        
        el.addEventListener('blur', () => {
            el.style.boxShadow = 'none';
        });
    });
}

/* ============================================
   3D TILT EFFECT
   ============================================ */
function initTiltEffect() {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;
    
    const tiltElements = document.querySelectorAll('.hobby-card, .phobia-card');
    
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

/* ============================================
   SMOOTH SCROLL POLYFILL
   ============================================ */
if (!('scrollBehavior' in document.documentElement.style)) {
    // Simple smooth scroll polyfill for older browsers
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                const startPosition = window.pageYOffset;
                const targetPosition = targetElement.offsetTop - 80;
                const distance = targetPosition - startPosition;
                const duration = 800;
                let start = null;
                
                const step = (timestamp) => {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    const percentage = Math.min(progress / duration, 1);
                    
                    // Ease in-out cubic
                    const ease = percentage < 0.5 
                        ? 4 * percentage * percentage * percentage 
                        : 1 - Math.pow(-2 * percentage + 2, 3) / 2;
                    
                    window.scrollTo(0, startPosition + distance * ease);
                    
                    if (progress < duration) {
                        window.requestAnimationFrame(step);
                    }
                };
                
                window.requestAnimationFrame(step);
            }
        });
    });
}
