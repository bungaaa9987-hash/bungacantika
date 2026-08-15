// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
    menu.classList.toggle("active");
});

// Tombol kontak
const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function () {
    alert("Terima kasih sudah mengunjungi portofolio saya!");
});

// Tombol project
const projectButtons = document.querySelectorAll(".project-card button");

projectButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        alert("Project sedang dalam pengembangan.");
    });
});
