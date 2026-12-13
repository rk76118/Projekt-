var tabs = document.querySelectorAll(".tab");
var packages = document.querySelectorAll(".package");

tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        tabs.forEach(function (item) {
            item.classList.toggle("active", item === tab);
            item.setAttribute("aria-pressed", item === tab);
        });

        packages.forEach(function (item) {
            item.hidden = item.dataset.category !== tab.dataset.category;
        });
    });
});
