
// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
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
}

// Current year and last modified date
const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#last-modified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

// Display saved drills from localStorage
const savedDrillsContainer = document.querySelector("#saved-drills");

function displaySavedDrills() {
    if (!savedDrillsContainer) return;

    const savedDrills = JSON.parse(
        localStorage.getItem("savedDrills") || "[]"
    );

    savedDrillsContainer.innerHTML = "";

    if (savedDrills.length === 0) {
        savedDrillsContainer.textContent =
            "You have not saved any drills yet.";
        return;
    }

    savedDrills.forEach((drill) => {
        const article = document.createElement("article");
        article.classList.add("saved-drill");

        const heading = document.createElement("h3");
        heading.textContent = drill.name;

        const description = document.createElement("p");
        description.textContent = drill.description;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", () => {
            removeSavedDrill(drill.id);
        });

        article.append(heading, description, removeButton);
        savedDrillsContainer.appendChild(article);
    });
}

// Remove a saved drill
function removeSavedDrill(drillId) {
    let savedDrills = JSON.parse(
        localStorage.getItem("savedDrills") || "[]"
    );

    savedDrills = savedDrills.filter(
        (drill) => drill.id !== drillId
    );

    localStorage.setItem("savedDrills", JSON.stringify(savedDrills));

    displaySavedDrills();
}

// Display the saved drills when the planner page loads
displaySavedDrills();

// Display submitted planner information on the thank-you page
const results = document.querySelector("#form-results");

if (results) {
    const params = new URLSearchParams(window.location.search);

    ["name", "goal", "days", "email"].forEach((field) => {
        const paragraph = document.createElement("p");
        const value = params.get(field) || "Not provided";

        paragraph.textContent = `${field}: ${value}`;
        results.appendChild(paragraph);
    });
}
