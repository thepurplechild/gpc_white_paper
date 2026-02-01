
/**
 * Global Interaction Rules for Stitch Luxury Investor Website
 */

// Configuration
const CONFIG = {
    scrollSpeed: 0.7,
    scrollSnap: true,
    sectionUnlockDelay: 1500, // ms
    cursorMagnetismStrength: 0.4, // Medium
    cursorTargets: 'button, input, a, .magnetic-target',
    textFadeInDistance: 150,
    textFadeOutDistance: 120
};

// Initialize Interactions
document.addEventListener('DOMContentLoaded', () => {
    initLenis();
    initMagnetism();
    initTextFade();
    initSectionLock();
    initCustomCursor();
});

// 1. Scroll Speed & Smoothness (Lenis)
let lenis;
function initLenis() {
    lenis = new Lenis({
        duration: 1.2 / CONFIG.scrollSpeed,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });
    window.lenis = lenis;

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

// 2. Cursor Magnetism
function initMagnetism() {
    const targets = document.querySelectorAll(CONFIG.cursorTargets);

    targets.forEach(target => {
        target.addEventListener('mousemove', (e) => {
            const rect = target.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;

            gsap.to(target, {
                x: deltaX * CONFIG.cursorMagnetismStrength,
                y: deltaY * CONFIG.cursorMagnetismStrength,
                duration: 0.3,
                ease: "power2.out"
            });

            // If there's a custom cursor, we can make it stick too
            const cursor = document.querySelector('.custom-cursor');
            if (cursor) {
                gsap.to(cursor, {
                    x: e.clientX,
                    y: e.clientY,
                    scale: 2,
                    duration: 0.1
                });
            }
        });

        target.addEventListener('mouseleave', () => {
            gsap.to(target, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });

            const cursor = document.querySelector('.custom-cursor');
            if (cursor) {
                gsap.to(cursor, {
                    scale: 1,
                    duration: 0.3
                });
            }
        });
    });
}

// 3. Text Fade In/Out
function initTextFade() {
    const fadeElements = document.querySelectorAll('.fade-text, p, h1, h2, h3, h4, h5, h6');

    fadeElements.forEach(el => {
        // Initial state
        gsap.set(el, { opacity: 0, y: 20 });

        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: `top bottom-=${CONFIG.textFadeInDistance}px`,
                end: `bottom top+=${CONFIG.textFadeOutDistance}px`,
                toggleActions: "play reverse play reverse",
                // markers: true,
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });
}

// 4. Section Unlock Delay
function initSectionLock() {
    if (!CONFIG.sectionUnlockDelay) return;

    let isLocked = false;
    let lastSection = null;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target !== lastSection) {
                lastSection = entry.target;
                lockScroll();
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('section, .section-block').forEach(section => {
        observer.observe(section);
    });

    function lockScroll() {
        if (isLocked) return;
        isLocked = true;
        lenis.stop();

        // Show a visual progress/lock indicator if needed
        document.body.classList.add('scroll-locked');

        setTimeout(() => {
            isLocked = false;
            lenis.start();
            document.body.classList.remove('scroll-locked');
        }, CONFIG.sectionUnlockDelay);
    }
}

// 5. Custom Cursor
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
    });
}
