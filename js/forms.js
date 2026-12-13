// Formularët Login, Rezervo dhe Kontakti: ende nuk ka server, shfaqet vetëm mesazhi
var demoForm = document.querySelector(".demo-form");
var bookingDate = document.getElementById("data");

demoForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var message = demoForm.querySelector(".message");
    message.textContent = demoForm.dataset.message;
    message.className = "message success";
    demoForm.reset();
});

// Termini nuk mund të rezervohet për një ditë që ka kaluar
if (bookingDate) {
    bookingDate.min = new Date().toISOString().split("T")[0];
}
