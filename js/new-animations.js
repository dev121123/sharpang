// ============================================
// SCROLL-TRIGGERED ANIMATIONS FOR ALL SECTIONS
// Using Intersection Observer for reliable animations
// ============================================

// Animation Observer Configuration
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

// Create Intersection Observer
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            // Optionally unobserve after animation
            animationObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize animations when DOM is ready
function initScrollAnimations() {
    // Portfolio Items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
        item.style.setProperty('--animation-order', index);
        animationObserver.observe(item);
    });

    // Testimonial Cards
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        card.style.setProperty('--animation-order', index);
        animationObserver.observe(card);
    });

    // Award Cards
    const awardCards = document.querySelectorAll('.award-card');
    awardCards.forEach((card, index) => {
        card.style.setProperty('--animation-order', index);
        animationObserver.observe(card);
    });

    // Timeline Items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.setProperty('--animation-order', index);
        animationObserver.observe(item);
    });

    // Logo Items
    const logoItems = document.querySelectorAll('.logo-item');
    logoItems.forEach((item, index) => {
        item.style.setProperty('--animation-order', index);
        animationObserver.observe(item);
    });

    // CTA Features
    const ctaFeatures = document.querySelectorAll('.cta-feature');
    ctaFeatures.forEach((feature, index) => {
        feature.style.setProperty('--animation-order', index);
        animationObserver.observe(feature);
    });

    // Section Titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        animationObserver.observe(title);
    });

    // Section Tags
    const sectionTags = document.querySelectorAll('.section-tag');
    sectionTags.forEach(tag => {
        animationObserver.observe(tag);
    });

    // About Content
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
        animationObserver.observe(aboutContent);
    }

    // Feature Items
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
        item.style.setProperty('--animation-order', index);
        animationObserver.observe(item);
    });

    console.log('✅ Scroll animations initialized for all sections');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
    initScrollAnimations();
}
