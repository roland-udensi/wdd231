
import { saveDrill } from "./data.js";

const container = document.querySelector("#drill-container");
const status = document.querySelector("#status");
const search = document.querySelector("#search");
const dialog = document.querySelector("#drill-dialog");
const dialogContent = document.querySelector("#dialog-content");

let drills = [];

async function getDrills() {
    try {
        const response = await fetch("data/drills.json");

        if (!response.ok) {
            throw new Error("Unable to load training activities.");
        }

        drills = await response.json();
        displayDrills(drills);
        status.textContent = `Showing ${drills.length} training activities.`;

    } catch (error) {
        status.textContent = error.message;
    }
}

function displayDrills(items) {
    container.innerHTML = items.map(drill => `
        <article class="drill-card">
            <h2>${drill.name}</h2>
            <p><strong>Category:</strong> ${drill.category}</p>
            <p><strong>Level:</strong> ${drill.level}</p>
            <p><strong>Duration:</strong> ${drill.duration}</p>
            <p>${drill.description}</p>
            <button class="btn details" data-id="${drill.id}">Details</button>
            <button class="btn save" data-id="${drill.id}">Save Drill</button>
        </article>
    `).join("");
}

search.addEventListener("input", () => {
    const filtered = drills.filter(drill =>
        drill.name.toLowerCase().includes(search.value.toLowerCase()) ||
        drill.category.toLowerCase().includes(search.value.toLowerCase())
    );

    displayDrills(filtered);
    status.textContent = `${filtered.length} activities found.`;
});

container.addEventListener("click", event => {
    const id = Number(event.target.dataset.id);
    const drill = drills.find(item => item.id === id);

    if (!drill) return;

    if (event.target.classList.contains("save")) {
        saveDrill(drill);
        event.target.textContent = "Saved!";
    }

    if (event.target.classList.contains("details")) {
        dialogContent.innerHTML = `
            <h2>${drill.name}</h2>
            <p>${drill.description}</p>
            <p><strong>Benefit:</strong> ${drill.benefit}</p>
            <p><strong>Level:</strong> ${drill.level}</p>
            <p><strong>Duration:</strong> ${drill.duration}</p>
        `;
        dialog.showModal();
    }
});

document.querySelector("#close-dialog").addEventListener("click", () => {
    dialog.close();
});

getDrills();
