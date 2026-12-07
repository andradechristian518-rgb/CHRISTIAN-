
// WEBSITE LOADED
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to John Paul's Portfolio!");


    // NAVIGATION LINKS
    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log("Clicked: " + link.textContent);

        });

    });


    // PROFILE IMAGE CHECK
    const profileImage = document.querySelector(".hero-image img");

    profileImage.addEventListener("error", function () {

        console.error("Profile picture not found. Check images folder.");

    });

});
