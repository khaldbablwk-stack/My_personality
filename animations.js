/* ============================================
   MYSTERY PERSONA - ANIMATIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initParallaxEffect();
    initHeroAnimations();
    initStaggerAnimations();
});

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
function initScrollReveal() {
    // Main reveal elements
    const revealElements = document.querySelectorAll('.section-header, .glass-card, .phobia-card');
    
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    revealElements.forEach((el, index) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${index * 0.08}s`;
        revealObserver.observe(el);
    });
    
    // Grid items with stagger
    const grids = document.querySelectorAll('.hobbies-grid, .likes-grid, .dislikes-grid, .phobias-grid, .food-grid');
    
    grids.forEach(grid => {
        const children = grid.children;
        Array.from(children).forEach((child, index) => {
            child.classList.add('reveal');
            child.classList.add(`stagger-${(index % 6) + 1}`);
            revealObserver.observe(child);
        });
    });
    
    // About section special animation
    const aboutCard = document.querySelector('.about-card');
    if (aboutCard) {
        aboutCard.classList.add('reveal-scale');
        revealObserver.observe(aboutCard);
    }
}

/* ============================================
   PARALLAX EFFECT
   ============================================ */
function initParallaxEffect() {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;
    
    const heroImage = document.querySelector('.hero-image-wrapper');
    const orbs = document.querySelectorAll('.gradient-orb');
    
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;
    let isActive = false;
    
    const handleMouseMove = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        
        if (!isActive) {
            isActive = true;
            animateParallax();
        }
    };
    
    const animateParallax = () => {
        // Smooth interpolation
        currentX += (mouseX - currentX) * 0.08;
        currentY += (mouseY - currentY) * 0.08;
        
        // Apply to hero image (opposite direction for depth)
        if (heroImage) {
            heroImage.style.transform = `translate(${-currentX * 20}px, ${-currentY * 20}px)`;
        }
        
        // Apply to orbs with different speeds
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 8;
            orb.style.transform = `translate(${currentX * speed}px, ${currentY * speed}px)`;
        });
        
        // Continue animation if significant movement
        if (Math.abs(mouseX - currentX) > 0.001 || Math.abs(mouseY - currentY) > 0.001) {
            rafId = requestAnimationFrame(animateParallax);
        } else {
            isActive = false;
        }
    };
    
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    // Scroll parallax for decorative elements
    initScrollParallax();
}

function initScrollParallax() {
    const shapes = document.querySelectorAll('.floating-shape');
    if (shapes.length === 0) return;
    
    let ticking = false;
    
    const handleScroll = () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.pageYOffset;
                
                shapes.forEach((shape, index) => {
                    const speed = (index + 1) * 0.08;
                    const yPos = scrollY * speed;
                    shape.style.transform = `translateY(${yPos}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ============================================
   HERO ANIMATIONS
   ============================================ */
function initHeroAnimations() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Add load animation class
    document.body.classList.add('page-loaded');
    
    // Scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const navbar = document.getElementById('navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = aboutSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Hide scroll indicator on scroll
    let scrollIndicatorVisible = true;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100 && scrollIndicatorVisible) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
            scrollIndicatorVisible = false;
        } else if (window.pageYOffset <= 100 && !scrollIndicatorVisible) {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
            scrollIndicatorVisible = true;
        }
    }, { passive: true });
}

/* ============================================
   STAGGER ANIMATIONS
   ============================================ */
function initStaggerAnimations() {
    // Section headers stagger
    const sectionHeaders = document.querySelectorAll('.section-header');
    
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    child.style.animationDelay = `${index * 0.15}s`;
                    child.classList.add('fade-in-up');
                });
                headerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    sectionHeaders.forEach(header => headerObserver.observe(header));
}

/* ============================================
   TEXT SCRAMBLE EFFECT (Optional)
   ============================================ */
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }
    
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        
        this.queue = [];
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }
        
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    
    update() {
        let output = '';
        let complete = 0;
        
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="scramble-char">${char}</span>`;
            } else {
                output += from;
            }
        }
        
        this.el.innerHTML = output;
        
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
    
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

/* ============================================
   REVEAL ANIMATION CLASSES
   ============================================ */
// Add CSS classes dynamically
const revealStyles = document.createElement('style');
revealStyles.textContent = `
    .fade-in-up {
        animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        opacity: 0;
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
    
    .scramble-char {
        color: var(--accent-cyan);
    }
`;
document.head.appendChild(revealStyles);

/* ============================================
   INTERSECTION OBSERVER HELPER
   ============================================ */
function createObserver(elements, callback, options = {}) {
    const defaultOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };
    
    const observerOptions = { ...defaultOptions, ...options };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            callback(entry);
        });
    }, observerOptions);
    
    elements.forEach(el => observer.observe(el));
    
    return observer;
}

/* ============================================
   NUMBER COUNTER ANIMATION
   ============================================ */
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (target - start) * easeOutQuart);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    };
    
    requestAnimationFrame(updateCounter);
}

/* ============================================
   MAGNETIC EFFECT HELPER
   ============================================ */
function initMagneticEffect(elements, strength = 0.3) {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;
    
    elements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
}
