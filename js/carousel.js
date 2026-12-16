// ===== CARROSSEL FLUIDO HERO =====
class HeroCarousel {
    constructor(containerSelector, interval = 5000) {
        this.slides = document.querySelectorAll(containerSelector);
        this.currentIndex = 0;
        this.interval = interval;
        this.timer = null;
        
        if (this.slides.length > 0) {
            this.init();
        }
    }

    init() {
        this.slides[0].classList.add('active');
        this.start();
    }

    next() {
        this.slides[this.currentIndex].classList.remove('active');
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.slides[this.currentIndex].classList.add('active');
    }

    start() {
        this.timer = setInterval(() => this.next(), this.interval);
    }

    stop() {
        clearInterval(this.timer);
    }
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new HeroCarousel('.hero__slide', 5000);
});
