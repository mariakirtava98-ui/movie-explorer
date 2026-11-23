const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});
