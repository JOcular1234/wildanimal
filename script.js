// API CONFIG

const API_KEY = "ISZE7ohZCI5aVXMLDGUOsg==lC1ODuck45QOb0SD";
const API_URL = "https://api.api-ninjas.com/v1/animals?name=";


// DOM ELEMENTS

const searchInput = document.getElementById("animalInput");
const resultBox = document.querySelector(".result-box");


// SEARCH BUTTON FUNCTION

async function getAnimal() {

    const animalName = searchInput.value.trim();

    if (animalName === "") {
        alert("Please enter an animal name");
        return;
    }

    // Show loading
    resultBox.innerHTML = "<p>Loading animal information...</p>";

    try {

        const response = await fetch(API_URL + animalName, {
            headers: {
                "X-Api-Key": API_KEY
            }
        });

        const data = await response.json();

        // No results
        if (data.length === 0) {
            resultBox.innerHTML = "<p>No animal found.</p>";
            return;
        }

        displayAnimals(data);

    } catch (error) {

        console.error(error);

        resultBox.innerHTML =
            "<p>Something went wrong while fetching data.</p>";
    }
}


// DISPLAY ANIMAL DATA

function displayAnimals(animals) {

    resultBox.innerHTML = "";

    animals.forEach(animal => {

        const card = document.createElement("div");
        card.classList.add("animal-card");

        card.innerHTML = `
        
        <h2>${animal.name}</h2>

        <p><strong>Scientific Name:</strong>
        ${animal.taxonomy?.scientific_name || "Unknown"}
        </p>

        <p><strong>Diet:</strong>
        ${animal.characteristics?.diet || "Unknown"}
        </p>

        <p><strong>Lifespan:</strong>
        ${animal.characteristics?.lifespan || "Unknown"}
        </p>

        <p><strong>Habitat:</strong>
        ${animal.characteristics?.habitat || "Unknown"}
        </p>

        <p><strong>Location:</strong>
        ${animal.locations ? animal.locations.join(", ") : "Unknown"}
        </p>

        `;

        resultBox.appendChild(card);

    });
}


// ENTER KEY SEARCH

searchInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        getAnimal();
    }

});


// AUTO CLEAR RESULTS

searchInput.addEventListener("input", function () {

    if (searchInput.value === "") {
        resultBox.innerHTML = "";
    }

});