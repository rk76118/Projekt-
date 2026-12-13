document.querySelectorAll(".btn-show").forEach(function (button) {
    button.addEventListener("click", function () {
        var input = document.getElementById(button.dataset.input);
        var isHidden = input.type === "password";

        input.type = isHidden ? "text" : "password";
        button.textContent = isHidden ? "Fshih" : "Shfaq";
    });
});
