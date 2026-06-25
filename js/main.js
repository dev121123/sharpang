// ============================================
// GSAP Animations & Interactive Features
// ============================================

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// ============================================
// Preloader
// ============================================
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');

    gsap.to(preloader, {
        opacity: 0,
        duration: 1,
        delay: 1.5,
        onComplete: () => {
            preloader.classList.add('hidden');
        }
    });
});

// ============================================
// Custom Cursor
// ============================================
const cursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower) {
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
    });

    function animateCursor() {
        const distX = cursorX - followerX;
        const distY = cursorY - followerY;

        followerX += distX * 0.1;
        followerY += distY * 0.1;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Cursor effects on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .portfolio-item');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Counter Animation
// ============================================
const counters = document.querySelectorAll('.stat-number');

counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    });

    observer.observe(counter);
});

// ============================================
// GSAP ScrollTrigger Animations - DISABLED FOR CARDS
// Cards are visible by default with CSS opacity:1
// Only animate hero and other non-card elements
// ============================================

// Hero Section Animation
gsap.from('.hero-content', {
    scrollTrigger: {
        trigger: '.hero-section',
        start: 'top center',
    },
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: 'power3.out'
});

// About Section Animation
gsap.from('.about-content', {
    scrollTrigger: {
        trigger: '.about-section',
        start: 'top 70%',
    },
    opacity: 0,
    x: -50,
    duration: 1,
    ease: 'power3.out'
});

// Section Titles Animation
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 80%',
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    });
});

// NOTE: Service cards, portfolio items, testimonial cards, and award cards
// are NOT animated with GSAP to avoid visibility issues.
// They are visible by default with CSS opacity:1

console.log('✅ Main.js loaded - Card animations disabled for visibility');
// Video Gallery Enhancement
document.addEventListener('DOMContentLoaded', function() {
    // Lazy load videos
    const videos = document.querySelectorAll('video');
    
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const video = entry.target;
                video.load();
                videoObserver.unobserve(video);
            }
        });
    });
    
    videos.forEach(video => {
        videoObserver.observe(video);
    });
    
    // Add play/pause functionality on hover for video cards
    const videoCards = document.querySelectorAll('.video-card video');
    
    videoCards.forEach(video => {
        video.addEventListener('mouseenter', function() {
            if (this.paused) {
                this.play().catch(e => console.log('Auto-play prevented'));
            }
        });
        
        video.addEventListener('mouseleave', function() {
            if (!this.paused) {
                this.pause();
            }
        });
    });
});