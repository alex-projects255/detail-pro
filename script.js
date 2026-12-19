
// Изменение шапки при прокрутке
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Появление элементов при прокрутке
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    '.service-card, .about, footer'
).forEach((element) => {
    observer.observe(element);
});

// Плавная прокрутка к разделам
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log('DETAIL PRO успешно запущен!');

/* ===== INTERACTIVE BEFORE / AFTER ===== */

const comparison = document.querySelector('.comparison');

if (comparison) {
    const slider = comparison.querySelector('.compare-range');
    const before = comparison.querySelector('.before-layer');
    const line = comparison.querySelector('.compare-line');

    function updateComparison() {
        const value = slider.value;

        before.style.width = value + '%';
        line.style.left = value + '%';
    }

    slider.addEventListener('input', updateComparison);

    updateComparison();
}
