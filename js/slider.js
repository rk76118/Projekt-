var slides = document.querySelectorAll(".slide");
var dots = document.querySelectorAll(".dot");
var current = 0;

function showSlide(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");

    // Pas slide-it të fundit kthehemi te i pari, dhe anasjelltas
    current = (index + slides.length) % slides.length;

    slides[current].classList.add("active");
    dots[current].classList.add("active");
}

document.getElementById("prev").addEventListener("click", function () {
    showSlide(current - 1);
});

document.getElementById("next").addEventListener("click", function () {
    showSlide(current + 1);
});

dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
        showSlide(index);
    });
});
