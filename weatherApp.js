const search = document.getElementById("searching");
const cityInput = document.getElementById("cityInput");
const box = document.querySelector(".box");

let apiKey = "d64e6cf9649f1ddf80c54b35305f5b60";

function searching() {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter a city name");
        return;
    }
    getLongLat(city);
}
search.addEventListener("click", searching);

async function getLongLat(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${apiKey}`
        );
        const data = await response.json();
        console.log(data);

        if (data.length === 0) {
            alert("City not found. Try again.");
            return;
        }
        const firstResult = data[0];
        getWeather(firstResult.lat, firstResult.lon);
    } catch (error) {
        console.error("Error fetching lat/lon:", error);
    }
}

async function getWeather(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
        );
        const data = await response.json();
        console.log(data);
        displayWeather(data);

        // Save the successfully searched city so we can reload it next visit
        localStorage.setItem("lastSearchedCity", data.name);
    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

function displayWeather(data) {
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    box.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${iconUrl}" alt="${data.weather[0].description}" />
        <p>${Math.round(data.main.temp)}°C</p>
        <p>${data.weather[0].description}</p>
    `;
}
    
        // <p>${data.weather[3].main}</p> //It does not work. Why?
        
// On page load, check if a city was saved from last time
window.addEventListener("DOMContentLoaded", () => {
    const savedCity = localStorage.getItem("lastSearchedCity");
    if (savedCity) {
        getLongLat(savedCity);
    }
});