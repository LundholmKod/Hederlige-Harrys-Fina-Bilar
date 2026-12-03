fetch("components/nav.html")
    .then(function (response) {
        return response.text();
    })
    .then(function (html) {
        document.querySelector("#nav-container").innerHTML = html;

        const hamburger = document.querySelector(".hamburger");
        const navMenu = document.querySelector(".nav-menu");

        hamburger.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    });


fetch("components/footer.html")
    .then(function (response) {
        return response.text();
    })
    .then(function (html) {
        document.querySelector("#footer-container").innerHTML = html;
    });