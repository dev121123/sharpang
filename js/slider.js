// Finishes Slider Functionality
class FinishesSlider {
    constructor() {
        this.track = document.getElementById('finishesTrack');
        this.slides = document.querySelectorAll('.finish-slide');
        this.prevBtn = document.querySelector('.finishes-slider-wrapper .slider-prev');
        this.nextBtn = document.querySelector('.finishes-slider-wrapper .slider-next');
        this.dotsContainer = document.getElementById('finishesDots');
        this.currentIndex = 0;
        this.autoScrollInterval = null;

        if (this.track && this.slides.length > 0) {
            this.init();
        }
    }

    init() {
        this.createDots();
        this.attachEventListeners();
        this.startAutoScroll();
    }

    createDots() {
        this.slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(index));
            this.dotsContainer.appendChild(dot);
        });
    }

    attachEventListeners() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
    }

    goToSlide(index) {
        this.currentIndex = index;
        const offset = -index * 100;
        this.track.style.transform = `translateX(${offset}%)`;
        this.updateDots();
        this.resetAutoScroll();
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(this.currentIndex);
    }

    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(this.currentIndex);
    }

    updateDots() {
        const dots = this.dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    startAutoScroll() {
        this.autoScrollInterval = setInterval(() => {
            this.nextSlide();
        }, 4000);
    }

    resetAutoScroll() {
        clearInterval(this.autoScrollInterval);
        this.startAutoScroll();
    }
}

// Dream Home Carousel Functionality
class DreamCarousel {
    constructor() {
        this.track = document.getElementById('dreamTrack');
        this.slides = document.querySelectorAll('.dream-slide');
        this.dotsContainer = document.getElementById('dreamDots');
        this.currentIndex = 0;
        this.autoScrollInterval = null;

        if (this.track && this.slides.length > 0) {
            this.init();
        }
    }

    init() {
        this.createDots();
        this.startAutoScroll();
    }

    createDots() {
        this.slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(index));
            this.dotsContainer.appendChild(dot);
        });
    }

    goToSlide(index) {
        this.currentIndex = index;
        const offset = -index * 100;
        this.track.style.transform = `translateX(${offset}%)`;
        this.updateDots();
        this.resetAutoScroll();
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(this.currentIndex);
    }

    updateDots() {
        const dots = this.dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    startAutoScroll() {
        this.autoScrollInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    resetAutoScroll() {
        clearInterval(this.autoScrollInterval);
        this.startAutoScroll();
    }
}

// Testimonials Slider Functionality
class TestimonialsSlider {
    constructor() {
        this.track = document.getElementById('testimonialsTrack');
        this.cards = document.querySelectorAll('.testimonial-card');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.dotsContainer = document.getElementById('sliderDots');
        this.currentIndex = 0;
        this.autoSlideInterval = null;
        this.slidesPerView = window.innerWidth > 991 ? 2 : 1;

        if (this.track && this.cards.length > 0) {
            this.init();
            this.handleResize();
        }
    }

    init() {
        this.cloneCards();
        this.createDots();
        this.attachEventListeners();
        this.startAutoSlide();
        this.updateSlider();
    }

    cloneCards() {
        // Clone cards for seamless infinite loop
        const cardsArray = Array.from(this.cards);

        // If odd number of cards and showing 2 at a time, clone first card
        if (this.slidesPerView === 2 && this.cards.length % 2 !== 0) {
            const firstCardClone = cardsArray[0].cloneNode(true);
            this.track.appendChild(firstCardClone);
            // Update cards NodeList
            this.cards = document.querySelectorAll('.testimonial-card');
        }
    }

    createDots() {
        const totalDots = Math.ceil(this.cards.length / this.slidesPerView);
        this.dotsContainer.innerHTML = '';

        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(i));
            this.dotsContainer.appendChild(dot);
        }
    }

    attachEventListeners() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
    }

    goToSlide(index) {
        const maxIndex = Math.ceil(this.cards.length / this.slidesPerView) - 1;
        this.currentIndex = Math.max(0, Math.min(index, maxIndex));
        this.updateSlider();
        this.resetAutoSlide();
    }

    nextSlide() {
        const maxIndex = Math.ceil(this.cards.length / this.slidesPerView) - 1;
        this.currentIndex = (this.currentIndex + 1) % (maxIndex + 1);
        this.updateSlider();
        this.resetAutoSlide();
    }

    prevSlide() {
        const maxIndex = Math.ceil(this.cards.length / this.slidesPerView) - 1;
        this.currentIndex = (this.currentIndex - 1 + (maxIndex + 1)) % (maxIndex + 1);
        this.updateSlider();
        this.resetAutoSlide();
    }

    updateSlider() {
        if (!this.cards[0]) return;

        const cardWidth = this.cards[0].offsetWidth;
        const gap = 32; // 2rem gap
        const offset = -(this.currentIndex * this.slidesPerView * (cardWidth + gap));
        this.track.style.transform = `translateX(${offset}px)`;
        this.updateDots();
    }

    updateDots() {
        const dots = this.dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    startAutoSlide() {
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Auto-slide every 5 seconds
    }

    resetAutoSlide() {
        clearInterval(this.autoSlideInterval);
        this.startAutoSlide();
    }

    handleResize() {
        window.addEventListener('resize', () => {
            const newSlidesPerView = window.innerWidth > 991 ? 2 : 1;
            if (newSlidesPerView !== this.slidesPerView) {
                this.slidesPerView = newSlidesPerView;
                this.currentIndex = 0;
                this.createDots();
                this.updateSlider();
            }
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new FinishesSlider();
    new DreamCarousel();
    new TestimonialsSlider();
});
