/* =========================================================
   CLASSFLOW - THEME
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeTheme
);


/* =========================================================
   INITIALIZE
========================================================= */

function initializeTheme() {

    const themeButton =
        document.getElementById(
            "themeButton"
        );


    if (!themeButton) {

        console.warn(
            "Theme button was not found."
        );

        return;

    }


    /*
        Load saved theme.
    */

    const savedTheme =
        localStorage.getItem(
            "classflow-theme"
        );


    /*
        If no theme was saved,
        use the system preference.
    */

    if (savedTheme) {

        setTheme(
            savedTheme
        );

    }
    else {

        const prefersDark =
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;


        setTheme(
            prefersDark
                ? "dark"
                : "light"
        );

    }


    /*
        Toggle theme.
    */

    themeButton.addEventListener(
        "click",
        toggleTheme
    );

}


/* =========================================================
   TOGGLE
========================================================= */

function toggleTheme() {

    const currentTheme =
        document.documentElement
            .getAttribute(
                "data-theme"
            );


    const newTheme =
        currentTheme === "dark"
            ? "light"
            : "dark";


    setTheme(
        newTheme
    );


    localStorage.setItem(
        "classflow-theme",
        newTheme
    );

}


/* =========================================================
   SET THEME
========================================================= */

function setTheme(theme) {

    document.documentElement
        .setAttribute(
            "data-theme",
            theme
        );


    updateThemeIcon(
        theme
    );

}


/* =========================================================
   UPDATE ICON
========================================================= */

function updateThemeIcon(theme) {

    const themeButton =
        document.getElementById(
            "themeButton"
        );


    if (!themeButton) {

        return;

    }


    const icon =
        themeButton.querySelector(
            "i"
        );


    if (!icon) {

        return;

    }


    if (theme === "dark") {

        /*
            Dark mode active.
            Show sun icon because
            clicking it switches back
            to light mode.
        */

        icon.className =
            "bi bi-sun-fill";


        themeButton.title =
            "Switch to light mode";

    }
    else {

        /*
            Light mode active.
        */

        icon.className =
            "bi bi-moon-stars-fill";


        themeButton.title =
            "Switch to dark mode";

    }

}