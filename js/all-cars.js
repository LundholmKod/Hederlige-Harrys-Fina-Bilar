const carList = document.querySelector("#all-car-list");

cars.forEach(function (car) {

    const article = document.createElement("article");
    article.classList.add("col-md-4");

    article.innerHTML = `
        <a href="cars.html?id=${car.id}" class="card h-100 text-decoration-none">

            <img
                src="${car.imageUrl}"
                class="card-img-top"
                alt="${car.type}"
            >

            <section class="card-body">

                <h2 class="card-title">
                    ${car.type}
                </h2>

                <p class="card-text">
                    Årsmodell: ${car.year}
                </p>

                <p class="card-text">
                    Pris: ${car.price} kr
                </p>

            </section>

        </a>
    `;

    carList.appendChild(article);
});