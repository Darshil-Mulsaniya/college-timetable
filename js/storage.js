/* =========================================================
   CLASSFLOW - STORAGE
========================================================= */

"use strict";


const PROFILE_STORAGE_KEY =
    "classflow-student-profile";


/* =========================================================
   LOAD PROFILE
========================================================= */

function loadStudentProfile() {

    try {

        const savedProfile =
            localStorage.getItem(
                PROFILE_STORAGE_KEY
            );


        if (!savedProfile) {

            return null;

        }


        return JSON.parse(
            savedProfile
        );

    }
    catch (error) {

        console.error(
            "ClassFlow: Unable to load saved profile.",
            error
        );


        return null;

    }

}


/* =========================================================
   SAVE PROFILE
========================================================= */

function saveStudentProfile(profile) {

    try {

        localStorage.setItem(
            PROFILE_STORAGE_KEY,
            JSON.stringify(profile)
        );


        return true;

    }
    catch (error) {

        console.error(
            "ClassFlow: Unable to save profile.",
            error
        );


        return false;

    }

}


/* =========================================================
   CLEAR PROFILE
========================================================= */

function clearStudentProfile() {

    try {

        localStorage.removeItem(
            PROFILE_STORAGE_KEY
        );

        return true;

    }
    catch (error) {

        console.error(
            "ClassFlow: Unable to clear profile.",
            error
        );


        return false;

    }

}