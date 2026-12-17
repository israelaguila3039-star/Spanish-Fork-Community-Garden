function hide() {
    $("#hidden").hide();
}

function show() {
    $("#hidden").show()
}

/*I didn't like you*/ 
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector("#nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
        navMenu.classList.toggle("active");

        const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
        hamburger.setAttribute("aria-expanded", !isExpanded);
    });

    const navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        });
    });
}