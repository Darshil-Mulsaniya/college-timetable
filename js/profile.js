/* =========================================================
   CLASSFLOW - PROFILE DROPDOWN
========================================================= */

"use strict";


document.addEventListener(
    "DOMContentLoaded",
    function () {

        const profileButton =
            document.getElementById(
                "profileButton"
            );

        const profileDropdown =
            document.getElementById(
                "profileDropdown"
            );


        if (
            !profileButton ||
            !profileDropdown
        ) {

            return;

        }


        /* =====================================================
           TOGGLE PROFILE
        ===================================================== */

        profileButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();


                const isOpen =
                    profileDropdown.classList.contains(
                        "show"
                    );


                if (isOpen) {

                    closeProfile();

                }
                else {

                    openProfile();

                }

            }
        );


        /* =====================================================
           OPEN
        ===================================================== */

        function openProfile() {

            profileDropdown.classList.add(
                "show"
            );

            profileButton.classList.add(
                "active"
            );

            profileButton.setAttribute(
                "aria-expanded",
                "true"
            );

        }


        /* =====================================================
           CLOSE
        ===================================================== */

        function closeProfile() {

            profileDropdown.classList.remove(
                "show"
            );

            profileButton.classList.remove(
                "active"
            );

            profileButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        /* =====================================================
           CLICK OUTSIDE
        ===================================================== */

        document.addEventListener(
            "click",
            function (event) {

                if (
                    !profileDropdown.contains(
                        event.target
                    ) &&
                    !profileButton.contains(
                        event.target
                    )
                ) {

                    closeProfile();

                }

            }
        );


        /* =====================================================
           CLOSE WHEN PROFILE LINK IS CLICKED
        ===================================================== */

        const profileLinks =
            profileDropdown.querySelectorAll(
                "a"
            );


        profileLinks.forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    function () {

                        closeProfile();

                    }
                );

            }
        );


        /* =====================================================
           ESCAPE
        ===================================================== */

        document.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.key === "Escape"
                ) {

                    closeProfile();

                }

            }
        );


        /* =====================================================
           LOGOUT
        ===================================================== */

        const logoutButton =
            document.getElementById(
                "logoutButton"
            );


        if (logoutButton) {

            logoutButton.addEventListener(
                "click",
                function () {

                    localStorage.removeItem(
                "classflow-authenticated"
            );

            localStorage.removeItem(
                "classflow-student-profile"
            );

            window.location.replace(
                "login.html"
            );
                }
            );

        }

    }
);