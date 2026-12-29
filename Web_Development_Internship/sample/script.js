console.log("JavaScript connected successfully!");

const button = document.getElementById("welcomeBtn");

button.addEventListener("click", function() {
    alert("Welcome to my website!");
});

const heading = document.getElementById("mainHeading");
const changeBtn = document.getElementById("changeBtn");

let isChanged = false;

changeBtn.addEventListener("click", function () {

    if (isChanged === false) {
        heading.textContent = "Welcome to My Learning Journey!";
        heading.style.color = "red";
        isChanged = true;

    } else {
        heading.textContent = "Welcome to My First Website";
        heading.style.color = "navy";
        isChanged = false;
    }

});

