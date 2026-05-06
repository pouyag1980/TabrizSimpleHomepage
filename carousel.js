let current = 0;
const sights = document.querySelectorAll('.sight');

function changeSlide(direction) {
    sights[current].classList.remove('active');
    current = (current + direction + sights.length) % sights.length;
    sights[current].classList.add('active');
}