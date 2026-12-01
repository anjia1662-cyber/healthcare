
// Mobile Navigation Menu

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
    menu.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
    });
});

// Set current year

document.getElementById("year").textContent =
    new Date().getFullYear();

// Appointment Form

const form = document.getElementById("appointmentForm");
const result = document.getElementById("result");
const dateInput = document.getElementById("date");

// Prevent selecting past dates

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const date = dateInput.value;
    const consent = document.getElementById("consent").checked;

    if (!name || !email || !service || !date || !consent) {
        result.textContent = "Please complete all required fields.";
        return;
    }

    result.textContent =
        "Thank you " + name +
        "! Your demo appointment request has been checked successfully. No real booking was sent or saved.";

    form.reset();
    dateInput.min = localDate;
});
