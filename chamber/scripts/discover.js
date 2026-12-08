
// Footer information
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;

// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Import places data
import { places } from "../data/places.mjs";

// Display places
const discoverContainer = document.querySelector("#discover-cards");

discoverContainer.innerHTML = places.map(place => `
    <article class="place-card">
        <h2>${place.name}</h2>
        <figure>
            <img src="images/${place.image}" alt="${place.name}" loading="lazy">
        </figure>
        <address>${place.address}</address>
        <p>${place.description}</p>
        <button type="button" class="learn-more">Learn More</button>
        <p class="extra-info" hidden>${place.details}</p>
    </article>
`).join("");

// Learn More buttons
document.querySelectorAll(".learn-more").forEach(button => {
    button.addEventListener("click", () => {
        const extraInfo = button.nextElementSibling;
        extraInfo.hidden = !extraInfo.hidden;
        button.textContent = extraInfo.hidden ? "Learn More" : "Show Less";
    });
});

// Visitor message using localStorage
const visitorMessage = document.querySelector("#visitor-message");
const now = Date.now();
const lastVisit = localStorage.getItem("lastVisit");

if (!lastVisit) {
    visitorMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const daysBetween = Math.floor(
        (now - Number(lastVisit)) / (1000 * 60 * 60 * 24)
    );

    if (daysBetween < 1) {
        visitorMessage.textContent = "Back so soon! Awesome!";
    } else {
        visitorMessage.textContent =
            `You last visited ${daysBetween} ${daysBetween === 1 ? "day" : "days"} ago.`;
    }
}

localStorage.setItem("lastVisit", now);
