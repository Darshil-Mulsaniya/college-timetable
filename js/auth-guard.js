/* =========================================================
   CLASSFLOW - AUTH GUARD
========================================================= */

"use strict";


(function () {

    const authenticated =
        localStorage.getItem(
            "classflow-authenticated"
        );


    if (
        authenticated !== "true"
    ) {

        window.location.replace(
            "login.html"
        );

    }

})();