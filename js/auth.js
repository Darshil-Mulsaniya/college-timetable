/* =========================================================
   CLASSFLOW - LOGIN AUTHENTICATION
========================================================= */

"use strict";


const AUTH_STORAGE_KEY =
    "classflow-authenticated";

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const loginForm =
            document.getElementById(
                "loginForm"
            );


        if (!loginForm) {

            console.error(
                "ClassFlow: loginForm was not found."
            );

            return;

        }


        loginForm.addEventListener(
            "submit",
            handleLogin
        );

    }
);


/* =========================================================
   LOGIN
========================================================= */

function handleLogin(event) {

    event.preventDefault();


    const nameInput =
        document.getElementById(
            "loginName"
        );

    const rollInput =
        document.getElementById(
            "loginRollNumber"
        );

    const batchInput =
        document.getElementById(
            "loginBatch"
        );

    const semesterInput =
        document.getElementById(
            "loginSemester"
        );

    const departmentInput =
        document.getElementById(
            "loginDepartment"
        );

    const message =
        document.getElementById(
            "loginMessage"
        );


    /* =====================================================
       SAFETY CHECK
    ===================================================== */

    if (
        !nameInput ||
        !rollInput ||
        !batchInput ||
        !semesterInput ||
        !departmentInput
    ) {

        showMessage(
            message,
            "Login form is incomplete.",
            "error"
        );

        console.error(
            "ClassFlow: One or more login fields are missing."
        );

        return;

    }


    /* =====================================================
       READ VALUES
    ===================================================== */

    const name =
        nameInput.value.trim();

    const rollNumber =
        rollInput.value.trim();

    const batch =
        batchInput.value;

    const semester =
        semesterInput.value;

    const department =
        departmentInput.value.trim();


    /* =====================================================
       VALIDATION
    ===================================================== */

    if (name.length < 2) {

        showMessage(
            message,
            "Please enter your full name.",
            "error"
        );

        nameInput.focus();

        return;

    }


    if (
        !/^\d{2}$/.test(
            rollNumber
        )
    ) {

        showMessage(
            message,
            "Roll number must contain exactly 2 digits.",
            "error"
        );

        rollInput.focus();

        return;

    }


    if (!batch) {

        showMessage(
            message,
            "Please select your batch.",
            "error"
        );

        batchInput.focus();

        return;

    }


    if (!semester) {

        showMessage(
            message,
            "Please select your semester.",
            "error"
        );

        semesterInput.focus();

        return;

    }


    /* =====================================================
       BATCH INFORMATION
    ===================================================== */

    const batches = {

        B1: {
            name: "Batch 1",
            rollStart: 1,
            rollEnd: 20
        },

        B2: {
            name: "Batch 2",
            rollStart: 21,
            rollEnd: 40
        },

        B3: {
            name: "Batch 3",
            rollStart: 41,
            rollEnd: 60
        },

        B4: {
            name: "Batch 4",
            rollStart: 61,
            rollEnd: 80
        }

    };


    const batchInfo =
        batches[batch];


    if (!batchInfo) {

        showMessage(
            message,
            "Invalid batch selected.",
            "error"
        );

        return;

    }


    const roll =
        parseInt(
            rollNumber,
            10
        );


    if (
        roll < batchInfo.rollStart ||
        roll > batchInfo.rollEnd
    ) {

        showMessage(
            message,
            `Roll number must be between ${String(
                batchInfo.rollStart
            ).padStart(2, "0")} and ${String(
                batchInfo.rollEnd
            ).padStart(2, "0")} for ${batchInfo.name}.`,
            "error"
        );

        rollInput.focus();

        return;

    }


    /* =====================================================
       CREATE PROFILE
    ===================================================== */

    const profile = {

        name: name,

        department:
            department ||
            "Information Technology",

        departmentShort:
            "IT Department",

        semester: semester,

        academicYear:
            "2026–27",

        batch: batch,

        batchName:
            batchInfo.name,

        rollNumber:
            rollNumber,

        rollRange:
            `${String(batchInfo.rollStart).padStart(2, "0")} – ${String(
                batchInfo.rollEnd
            ).padStart(2, "0")}`,

        totalStudents: 80,

        batchStudents: 20,

        status: "Active",

        className: "IT"

    };


    /* =====================================================
       SAVE
    ===================================================== */

    try {

        localStorage.setItem(
            PROFILE_STORAGE_KEY,
            JSON.stringify(profile)
        );


        localStorage.setItem(
            AUTH_STORAGE_KEY,
            "true"
        );

    }
    catch (error) {

        console.error(
            "ClassFlow: Login save failed.",
            error
        );


        showMessage(
            message,
            "Unable to save your information. Please try again.",
            "error"
        );

        return;

    }


    /* =====================================================
       SUCCESS
    ===================================================== */

    showMessage(
        message,
        "Login successful. Opening ClassFlow...",
        "success"
    );


    /*
     * Small delay so the user can
     * see the success message.
     */

    setTimeout(
        function () {

            window.location.replace(
                "index.html"
            );

        },
        300
    );

}


/* =========================================================
   MESSAGE
========================================================= */

function showMessage(
    element,
    text,
    type
) {

    if (!element) {

        return;

    }


    element.textContent =
        text;


    element.className =
        `login-message ${type}`;

}