const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".ul");

menu.onclick = function () {
    nav.classList.toggle("active");
};