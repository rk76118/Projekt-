function showPassword(id) {
    var input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}
var form = document.getElementById("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    var password = document.getElementById("password").value;
    var password2 = document.getElementById("password2").value;
    var message = document.getElementById("message");

    if (password.length < 8) {
        message.textContent = "Fjalëkalimi duhet të ketë të paktën 8 karaktere!";
        message.style.color = "red";
    } else if (password !== password2) {
        message.textContent = "Fjalëkalimet nuk përputhen!";
        message.style.color = "red";
    } else {
        message.textContent = "Llogaria u krijua me sukses!";
        message.style.color = "green";
        form.reset();
    }
});
