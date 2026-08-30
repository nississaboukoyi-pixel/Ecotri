/* ================================
   ECOTRI - JAVASCRIPT
   ================================ */


/* MENU MOBILE */

const menuToggle = document.querySelector(".menu-toggle");

const navbar = document.querySelector(".navbar");


if (menuToggle) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

    });

}


/* FERMER LE MENU APRÈS UN CLIC */

const navLinks =
    document.querySelectorAll(".navbar a");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("show");

    });

});


/* FORMULAIRE DE CONTACT */

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const nom =
                document.getElementById("nom").value;

            alert(
                "Merci " +
                nom +
                " ! Votre message a bien été pris en compte."
            );

            contactForm.reset();

        }
    );

}


/* ANIMATION SIMPLE AU SCROLL */

const cards =
    document.querySelectorAll(
        ".card, .project-card, .feature"
    );


const observer =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


cards.forEach(function (card) {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(20px)";

    card.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(card);

});