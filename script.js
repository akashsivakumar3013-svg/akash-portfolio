// ==========================================
// AKASH PORTFOLIO - MAIN JAVASCRIPT
// ==========================================


// ==========================================
// WELCOME PAGE
// Automatically opens portfolio after 10 sec
// ==========================================

const entryPage = document.getElementById("entry-page");
const enterButton = document.getElementById("enter-portfolio");

function openPortfolio() {

    if (!entryPage) return;

    entryPage.classList.add("hide");

    setTimeout(() => {

        entryPage.style.display = "none";

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 1000);
}


// Automatically open after 10 seconds

if (entryPage) {

    setTimeout(() => {
        openPortfolio();
    }, 10000);

}


// Enter button

if (enterButton) {

    enterButton.addEventListener(
        "click",
        openPortfolio
    );

}


// ==========================================
// MOBILE MENU
// ==========================================

const menuButton =
    document.querySelector(".menu-button");

const navLinks =
    document.querySelector(".nav-links");


if (menuButton && navLinks) {

    menuButton.addEventListener(
        "click",
        () => {

            navLinks.classList.toggle("open");

        }
    );


    navLinks
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    navLinks.classList.remove("open");

                }
            );

        });

}


// ==========================================
// PROJECTS
// SHOW ONLY FIRST 3
// ==========================================

const projectCards =
    document.querySelectorAll(
        "#projects .project-card"
    );

const showMoreButton =
    document.getElementById(
        "show-more-projects"
    );


// Hide projects after first 3

if (projectCards.length > 3) {

    projectCards.forEach(
        (card, index) => {

            if (index >= 3) {

                card.classList.add(
                    "project-hidden"
                );

            }

        }
    );

}


// ==========================================
// SHOW MORE PROJECTS
// ==========================================

if (showMoreButton) {

    showMoreButton.addEventListener(
        "click",
        () => {

            projectCards.forEach(
                (card, index) => {

                    if (index >= 3) {

                        card.classList.remove(
                            "project-hidden"
                        );

                    }

                }
            );


            showMoreButton.style.display =
                "none";

        }
    );

}


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const sections =
    document.querySelectorAll(
        "main section[id]"
    );

const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


window.addEventListener(
    "scroll",
    () => {

        let currentSection = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;


            if (
                window.scrollY >= sectionTop
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navigationLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            const href =
                link.getAttribute("href");


            if (
                href ===
                "#" + currentSection
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);