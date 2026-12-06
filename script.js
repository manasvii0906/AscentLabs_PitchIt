
// MOBILE NAVIGATION

let menuButton = document.getElementById("menuButton");

let navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

let links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// GET STARTED BUTTON

let startButton = document.getElementById("startButton");

let welcomeMessage = document.getElementById("welcomeMessage");

startButton.addEventListener("click", function() {

    welcomeMessage.innerHTML =
        "Welcome to SmartBite! 🥗 Let's eat healthier.";

});


// PRICING PLAN BUTTONS

function selectPlan(plan) {

    let message = document.getElementById("planMessage");

    message.innerHTML = "You selected the " + plan + " plan!";

}
