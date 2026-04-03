const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
let autoPlayTimer = null;

function showSlide(index) {
    slides.forEach(function (slide) { slide.classList.remove('active'); });
    dots.forEach(function (dot) { dot.classList.remove('active'); });

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(nextSlide, 4000);
}

function stopAutoPlay() {
    if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
    }
}

nextBtn.addEventListener('click', function () {
    prevSlide();  // BUG: 这里应该是 nextSlide()，右箭头应该向前走
    startAutoPlay();
});

prevBtn.addEventListener('click', function () {
    nextSlide();  // BUG: 这里应该是 prevSlide()，左箭头应该向后走
    startAutoPlay();
});

dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
        var index = parseInt(this.getAttribute('data-index'));
        showSlide(index);
        startAutoPlay();
    });
});

startAutoPlay();
