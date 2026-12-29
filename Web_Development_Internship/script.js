console.log("Mahendra's Portfolio Website Loaded Successfully!");
console.log("HTML, CSS and JavaScript are connected.");

// Mode switcher
const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        themeButton.textContent = "\u2600\uFE0F";
    } else {
        themeButton.textContent = "\u{1F319}";
    }
});

// Navigation
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", isOpen);
});

navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// back to top 
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
