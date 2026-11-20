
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

// Weather API
const apiKey = "910eb59ac696ffbe7533b811666ec679";

const city = "Port Harcourt";
const weatherURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city},NG&appid=${apiKey}&units=metric`;
async function getWeather() {
    const currentElement = document.querySelector("#weather-current");
    const forecastElement = document.querySelector("#weather-forecast");

    try {
        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Weather data unavailable");
        }

        const data = await response.json();

        // Current weather (first forecast entry)
        const current = data.list[0];

        currentElement.innerHTML = `
            <p><strong>Temperature:</strong> ${current.main.temp.toFixed(1)} °C</p>
            <p><strong>Condition:</strong> ${current.weather[0].description}</p>
        `;

        // Three-day forecast
        const dailyForecast = {};

        data.list.forEach(item => {
            const date = item.dt_txt.split(" ")[0];

            if (!dailyForecast[date] && item.dt_txt.includes("12:00:00")) {
                dailyForecast[date] = item;
            }
        });

        const days = Object.values(dailyForecast).slice(0, 3);

        forecastElement.innerHTML = days.map(day => `
            <div class="weather-card">
                <h4>${new Date(day.dt * 1000).toLocaleDateString("en", {
            weekday: "long"
        })}</h4>
                <p>${day.main.temp.toFixed(1)} °C</p>
                <p>${day.weather[0].description}</p>
            </div>
        `).join("");

    } catch (error) {
        currentElement.textContent = "Weather information is currently unavailable.";
        forecastElement.textContent = "";
        console.error(error);
    }
}

// Business spotlights
async function getSpotlights() {
    const spotlightElement = document.querySelector("#spotlight-container");

    try {
        const response = await fetch("data/members.json");
        const members = await response.json();

        // Select only Gold and Silver members
        const qualifiedMembers = members.filter(member =>
            member.membershipLevel === 2 || member.membershipLevel === 3
        );

        // Randomize members
        qualifiedMembers.sort(() => Math.random() - 0.5);

        // Select three members
        const selectedMembers = qualifiedMembers.slice(0, 3);

        spotlightElement.innerHTML = selectedMembers.map(member => `
            <article class="spotlight-card">
                <img src="images/${member.image}" alt="${member.name} logo">
                <h3>${member.name}</h3>
                <p>${member.address}</p>
                <p>${member.phone}</p>
                <p><a href="${member.website}" target="_blank" rel="noopener noreferrer">Visit Website</a></p>
                <p>Membership: ${member.membershipLevel === 3 ? "Gold" : "Silver"}</p>
            </article>
        `).join("");

    } catch (error) {
        spotlightElement.textContent = "Business spotlights are currently unavailable.";
        console.error(error);
    }
}

// Load homepage information
getWeather();
getSpotlights();
