

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("site-nav");


if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("active");

        const menuAberto = navigation.classList.contains("active");

        menuButton.setAttribute("aria-expanded", menuAberto);

        menuButton.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );

    });

    const linksMenu = navigation.querySelectorAll("a");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menu");

        });

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navigation.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menu");

        }

    });

}
