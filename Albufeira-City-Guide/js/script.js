// Find all Add to Favourites buttons
const favouriteButtons = document.querySelectorAll(
    ".attraction-card button:last-child"
);

// Get saved favourites from the browser
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

// Make each button work
favouriteButtons.forEach(function(button) {

    const card = button.closest(".attraction-card");
    const attractionName = card.querySelector("h3").textContent;

    // Show which attractions are already saved
    if (favourites.includes(attractionName)) {
        button.textContent = "❤️ Added";
    }

    button.addEventListener("click", function() {

        if (!favourites.includes(attractionName)) {

            favourites.push(attractionName);

            localStorage.setItem(
                "favourites",
                JSON.stringify(favourites)
            );

            button.textContent = "❤️ Added";

            alert(attractionName + " added to Favourites!");

        } else {

            alert("This attraction is already in your Favourites!");

        }

    });

});

// Display saved attractions on the Favourites page

const favouritesList = document.getElementById("favourites-list");

if (favouritesList) {

    let savedFavourites =
        JSON.parse(localStorage.getItem("favourites")) || [];

    if (savedFavourites.length === 0) {

        favouritesList.textContent =
            "You have not added any favourites yet.";

    } else {

      savedFavourites.forEach(function(attraction) {

    const item = document.createElement("p");

    item.textContent = "❤️ " + attraction + " ";

    const removeButton = document.createElement("button");

    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function() {

        savedFavourites = savedFavourites.filter(function(name) {
            return name !== attraction;
        });

        localStorage.setItem(
            "favourites",
            JSON.stringify(savedFavourites)
        );

        item.remove();

    });

    item.appendChild(removeButton);

    favouritesList.appendChild(item);

});
    }
}

// Contact Form

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been received.");

        contactForm.reset();

    });

}
// Search attractions
const searchInput = document.getElementById("searchInput");
const attractionCards = document.querySelectorAll(".attraction-card");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.toLowerCase();

        attractionCards.forEach(function (card) {
            const attractionName = card.textContent.toLowerCase();

            if (attractionName.includes(searchText)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// Filter attractions by category
const categoryFilter = document.getElementById("categoryFilter");

if (categoryFilter) {
    categoryFilter.addEventListener("change", function () {

        const selectedCategory = categoryFilter.value;

        attractionCards.forEach(function (card) {

            const cardCategory = card.getAttribute("data-category");

            if (selectedCategory === "all" || cardCategory === selectedCategory) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });
}

// Show and hide attraction details

document.querySelectorAll(".attraction-card").forEach(function(card) {

    const button = card.querySelector("button");
    const details = card.querySelector(".extra-details");

    if (button && details) {

        button.addEventListener("click", function() {

            if (details.hidden) {
                details.hidden = false;
                button.textContent = "Hide Details";
            } else {
                details.hidden = true;
                button.textContent = "View Details";
            }

        });

    }

});

// Update the favourites counter
function updateFavouritesCount() {
    const counter = document.getElementById("favouritesCount");

    if (counter) {
        const favourites = JSON.parse(
            localStorage.getItem("favourites") || "[]"
        );

        counter.textContent = favourites.length;
    }
}

updateFavouritesCount();



