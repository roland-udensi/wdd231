
/* Footer dates */
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;

/* Mobile navigation */

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
        menuButton.textContent = "❌";
        menuButton.setAttribute("aria-label", "Close navigation menu");
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.setAttribute("aria-expanded", "false");
    }
});

/* Get submitted form data */
const params = new URLSearchParams(window.location.search);

const firstName = params.get("firstName") || "Not provided";
const lastName = params.get("lastName") || "Not provided";
const email = params.get("email") || "Not provided";
const phone = params.get("phone") || "Not provided";
const organization = params.get("organization") || "Not provided";
const timestamp = params.get("timestamp") || "Not provided";

/* Format timestamp */
let formattedDate = timestamp;

if (timestamp !== "Not provided") {
    formattedDate = new Date(timestamp).toLocaleString();
}

/* Display submitted information */
const details = document.querySelector("#application-details");

const information = [
    ["First Name", firstName],
    ["Last Name", lastName],
    ["Email", email],
    ["Mobile Phone", phone],
    ["Organization", organization],
    ["Application Date", formattedDate]
];

information.forEach(([label, value]) => {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;
    paragraph.appendChild(strong);
    paragraph.append(value);

    details.appendChild(paragraph);
});

