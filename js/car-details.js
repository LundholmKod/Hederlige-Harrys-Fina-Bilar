// Hämtar bilens ID från adressfältet.
const params = new URLSearchParams(window.location.search);
const carId = Number(params.get("id"));

// Hittar rätt bil i den gemensamma listan.
const selectedCar = cars.find(car => car.id === carId);

// Hämtar bildgalleriets HTML-element.
const carImage = document.getElementById("car-image");
const thumbnails = document.getElementById("car-thumbnails");
const previousButton = document.getElementById("previous-image");
const nextButton = document.getElementById("next-image");

let currentImageIndex = 0;

// Visar information om den valda bilen.
if (selectedCar) {

    document.title = selectedCar.type + " | Hederlige Harrys";

    document.getElementById("car-name").textContent =
        selectedCar.type;

    document.getElementById("car-year").textContent =
        "Årsmodell: " + selectedCar.year;

    document.getElementById("car-price").textContent =
        selectedCar.price.toLocaleString("sv-SE") + " kr";

    document.getElementById("car-description").textContent =
        selectedCar.description;

    showSpecifications();
    showEquipment();
    createGallery();
    showImage();

    // Anropar Williams lånekalkylator.
    calculateLoan(selectedCar.price);

} else {

    document.getElementById("car-name").textContent =
        "Bilen hittades inte";

    document.getElementById("car-content").hidden = true;
}


// Visar bilens specifikationer.
function showSpecifications() {

    const specifications = [
        { label: "Årsmodell", value: selectedCar.year },
        {
            label: "Miltal",
            value: selectedCar.mileage.toLocaleString("sv-SE") + " mil"
        },
        { label: "Drivmedel", value: selectedCar.fuel },
        { label: "Växellåda", value: selectedCar.transmission },
        { label: "Hästkrafter", value: selectedCar.horsepower + " hk" },
        { label: "Drivning", value: selectedCar.drivetrain },
        { label: "Färg", value: selectedCar.color },
        { label: "Antal säten", value: selectedCar.seats },
        { label: "Karosstyp", value: selectedCar.bodyType }
    ];

    const container = document.getElementById("car-specifications");

    specifications.forEach(function (specification) {

        const item = document.createElement("section");
        item.classList.add("specification-item");

        const label = document.createElement("span");
        label.textContent = specification.label;

        const value = document.createElement("strong");
        value.textContent = specification.value;

        item.appendChild(label);
        item.appendChild(value);

        container.appendChild(item);
    });
}


// Visar bilens utrustning.
function showEquipment() {

    const equipmentList = document.getElementById("car-equipment");

    selectedCar.equipment.forEach(function (equipment) {

        const item = document.createElement("li");

        item.textContent = equipment;

        equipmentList.appendChild(item);
    });
}


// Skapar bildgalleriets mindre bilder.
function createGallery() {

    selectedCar.images.forEach(function (image, index) {

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("thumbnail-button");

        button.setAttribute(
            "aria-label",
            "Visa bild " + (index + 1)
        );

        const thumbnail = document.createElement("img");

        thumbnail.src = image;
        thumbnail.alt = selectedCar.type + " - Bild " + (index + 1);

        button.appendChild(thumbnail);

        button.addEventListener("click", function () {

            currentImageIndex = index;

            showImage();
        });

        thumbnails.appendChild(button);
    });

    // Döljer navigeringen om bilen bara har en bild.
    if (selectedCar.images.length <= 1) {

        previousButton.hidden = true;
        nextButton.hidden = true;
        thumbnails.hidden = true;
    }

    // Föregående bild.
    previousButton.addEventListener("click", function () {

        currentImageIndex--;

        if (currentImageIndex < 0) {

            currentImageIndex = selectedCar.images.length - 1;
        }

        showImage();
    });

    // Nästa bild.
    nextButton.addEventListener("click", function () {

        currentImageIndex++;

        if (currentImageIndex >= selectedCar.images.length) {

            currentImageIndex = 0;
        }

        showImage();
    });
}


// Visar den aktuella bilden.
function showImage() {

    carImage.src = selectedCar.images[currentImageIndex];

    carImage.alt =
        selectedCar.type + " - Bild " + (currentImageIndex + 1);

    const buttons = thumbnails.querySelectorAll(".thumbnail-button");

    buttons.forEach(function (button, index) {

        button.classList.toggle(
            "active",
            index === currentImageIndex
        );

        button.setAttribute(
            "aria-pressed",
            index === currentImageIndex
        );
    });
}