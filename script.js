// ===============================
// Welcome Message
// ===============================

window.onload = function () {
    console.log("Welcome to Spice Garden Restaurant");
};

// ===============================
// Contact Form Validation
// ===============================

function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your email.");
        return false;
    }

    if (phone === "") {
        alert("Please enter your phone number.");
        return false;
    }

    if (message === "") {
        alert("Please enter your message.");
        return false;
    }

    alert("Thank you! Your message has been sent.");

    return true;
}

// ===============================
// Button Click Effect
// ===============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        console.log("Button clicked!");

    });

});

// ===============================
// Card Hover Effect
// ===============================

const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";

    });

    card.addEventListener("mouseleave", function () {

        card.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";

    });

});

// ===============================
// Footer Year
// ===============================

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = "© " + new Date().getFullYear() + " Spice Garden Restaurant | All Rights Reserved";
}
