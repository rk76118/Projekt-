var emergency = document.getElementById("emergency");

document.getElementById("open-emergency").addEventListener("click", function () {
    emergency.showModal();
});

document.getElementById("close-emergency").addEventListener("click", function () {
    emergency.close();
});
