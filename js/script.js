// Planet data
/* const planets = [
    { name: "Mercury", description: "The smallest planet, closest to the Sun.", color: "#b0b0b0", facts: ["It has no moons.", "Surface is rocky."] },
    { name: "Venus", description: "The hottest planet, with thick clouds.", color: "#e0c070", facts: ["Rotates backwards.", "Thick atmosphere traps heat."] },
    { name: "Earth", description: "Our home planet.", color: "#4c8cff", facts: ["70% is water.", "Only planet with life."] },
    { name: "Mars", description: "The red planet.", color: "#c1440e", facts: ["Home to Olympus Mons.", "Has 2 small moons."] },
    { name: "Jupiter", description: "The largest planet.", color: "#d9a066", facts: ["Famous Great Red Spot.", "Has 79 moons."] },
    { name: "Saturn", description: "Known for its rings.", color: "#f5deb3", facts: ["Rings made of ice.", "Has 82 moons."] },
    { name: "Uranus", description: "Rotates on its side.", color: "#7fffd4", facts: ["Very cold.", "Has faint rings."] },
    { name: "Neptune", description: "The farthest planet.", color: "#4169e1", facts: ["Strong winds.", "Has 14 moons."] }
]; */





const planets = [
    { name: "Sun", img: "images/sun.png", facts: ["The star at the center of our solar system"] },
    { name: "Mercury", img: "images/mercury.png", facts: ["Smallest planet", "No moons"] },
    { name: "Venus", img: "images/venus.png", facts: ["Hottest planet", "Rotates backwards"] },
    { name: "Earth", img: "images/earth.png", facts: ["Only planet with life", "70% covered by water"] },
    { name: "Mars", img: "images/mars.png", facts: ["Red planet", "Has 2 moons"] },
    { name: "Jupiter", img: "images/jupiter.png", facts: ["Largest planet", "Great Red Spot"] },
    { name: "Saturn", img: "images/saturn.png", facts: ["Has rings", "82 moons"] },
    { name: "Uranus", img: "images/uranus.png", facts: ["Rotates on its side", "Very cold"] },
    { name: "Neptune", img: "images/neptune.png", facts: ["Farthest planet", "Strong winds"] }
];

const planetEls = document.querySelectorAll(".planet");
const infoPanel = document.querySelector(".planet-info");
const planetName = document.getElementById("planet-name");
const planetDesc = document.getElementById("planet-description");
const backBtn = document.getElementById("back-btn");
const nextFactBtn = document.getElementById("next-fact");

let activePlanetIndex = null;
let factIndex = 0;

planetEls.forEach((el, index) => {
    const img = document.createElement("img");
    img.src = planets[index].img;
    img.alt = planets[index].name;
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";
    img.style.borderRadius = "50%";
    el.appendChild(img);

    el.addEventListener("click", () => {
        activePlanetIndex = index;
        factIndex = 0;

        planetEls.forEach((p, i) => {
            if (i !== index) p.style.opacity = "0.2";
            else p.style.transform = "scale(3)";
        });

        planetName.textContent = planets[index].name;
        planetDesc.textContent = planets[index].facts[0] || "";
        infoPanel.classList.remove("hidden");
    });
});

backBtn.addEventListener("click", () => {
    planetEls.forEach(el => {
        el.style.transform = "scale(1)";
        el.style.opacity = "1";
    });
    infoPanel.classList.add("hidden");
    activePlanetIndex = null;
    factIndex = 0;
});

nextFactBtn.addEventListener("click", () => {
    if (activePlanetIndex !== null && planets[activePlanetIndex].facts) {
        factIndex++;
        if (factIndex >= planets[activePlanetIndex].facts.length) factIndex = 0;
        planetDesc.textContent = planets[activePlanetIndex].facts[factIndex];
    }
});
