/* =========================================================
   CLASSFLOW - STUDENT UI
========================================================= */

"use strict";

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (
            typeof studentProfile === "undefined"
        ) {

            console.error(
                "ClassFlow: studentProfile is not available."
            );

            return;
        }


        updateStudentNavbar();

        updateStudentDashboard();

        updateStudentProfilePage();

    }
);


/* =========================================================
   SET TEXT
========================================================= */

function setStudentText(
    id,
    value
) {

    const element =
        document.getElementById(id);


    if (!element) {

        return;

    }


    element.textContent =
        value ?? "";

}


/* =========================================================
   STUDENT INITIAL
========================================================= */

function getStudentInitial() {

    const name =
        studentProfile.name || "Student";


    return name
        .trim()
        .charAt(0)
        .toUpperCase();

}


/* =========================================================
   NAVBAR
========================================================= */

function updateStudentNavbar() {

    const initial =
        getStudentInitial();


    /* -----------------------------------------
       Navbar
    ----------------------------------------- */

    setStudentText(
        "navbarProfileAvatar",
        initial
    );


    setStudentText(
        "navbarProfileName",
        studentProfile.name
    );


    setStudentText(
        "navbarProfileDepartment",
        studentProfile.departmentShort
    );


    /* -----------------------------------------
       Dropdown
    ----------------------------------------- */

    setStudentText(
        "dropdownProfileAvatar",
        initial
    );


    setStudentText(
        "dropdownProfileName",
        studentProfile.name
    );


    setStudentText(
        "dropdownProfileDepartment",
        studentProfile.departmentShort
    );


    setStudentText(
        "dropdownDepartment",
        studentProfile.department
    );


    setStudentText(
        "dropdownSemester",
        studentProfile.semester
    );


    setStudentText(
        "dropdownBatch",
        studentProfile.batchName
    );


    setStudentText(
        "dropdownRollNumber",
        studentProfile.rollNumber
    );

}


/* =========================================================
   STUDENT DASHBOARD
========================================================= */

function updateStudentDashboard() {

    setStudentText(
        "heroStudentName",
        `${studentProfile.name}.`
    );


    setStudentText(
        "heroDepartment",
        studentProfile.department
    );


    setStudentText(
        "heroSemester",
        studentProfile.semester
    );


    setStudentText(
        "heroStudentCount",
        `${studentProfile.totalStudents} Students`
    );

}


/* =========================================================
   PROFILE PAGE
========================================================= */

function updateStudentProfilePage() {

    const initial =
        getStudentInitial();


    /* -----------------------------------------
       Identity
    ----------------------------------------- */

    setStudentText(
        "profilePageAvatar",
        initial
    );


    setStudentText(
        "profilePageName",
        studentProfile.name
    );


    setStudentText(
        "profilePageDepartment",
        studentProfile.department
    );


    setStudentText(
        "profilePageSemester",
        studentProfile.semester
    );


    setStudentText(
        "profilePageBatch",
        studentProfile.batchName
    );


    setStudentText(
        "profilePageRollNumber",
        `Roll No. ${studentProfile.rollNumber}`
    );


    setStudentText(
        "profilePageAcademicYear",
        studentProfile.academicYear
    );


    /* -----------------------------------------
       Personal Information
    ----------------------------------------- */

    setStudentText(
        "profileFullName",
        studentProfile.name
    );


    setStudentText(
        "profilePersonalRoll",
        studentProfile.rollNumber
    );


    setStudentText(
        "profilePersonalDepartment",
        studentProfile.department
    );


    setStudentText(
        "profileStatus",
        studentProfile.status
    );


    /* -----------------------------------------
       Academic Information
    ----------------------------------------- */

    setStudentText(
        "profileAcademicDepartment",
        studentProfile.department
    );


    setStudentText(
        "profileAcademicSemester",
        studentProfile.semester
    );


    setStudentText(
        "profileAcademicBatch",
        studentProfile.batchName
    );


    setStudentText(
        "profileAcademicRollRange",
        `Roll No. ${studentProfile.rollRange}`
    );


    setStudentText(
        "profileAcademicYear",
        studentProfile.academicYear
    );


    /* -----------------------------------------
       Class Overview
    ----------------------------------------- */

    setStudentText(
        "profileTotalStudents",
        studentProfile.totalStudents
    );


    setStudentText(
        "profileBatchStudents",
        studentProfile.batchStudents
    );


    setStudentText(
        "profileClassName",
        studentProfile.className
    );


    /* -----------------------------------------
       Profile Page Navbar
    ----------------------------------------- */

    setStudentText(
        "profileNavAvatar",
        initial
    );


    setStudentText(
        "profileNavName",
        studentProfile.name
    );


    setStudentText(
        "profileNavDepartment",
        studentProfile.departmentShort
    );

}


/* =========================================================
   LOCAL STORAGE SYNC
========================================================= */

window.addEventListener(
    "storage",
    function (event) {

        if (
            event.key !==
            "classflow-student-profile"
        ) {

            return;

        }


        const savedProfile =
            localStorage.getItem(
                "classflow-student-profile"
            );


        if (!savedProfile) {

            return;

        }


        try {

            const parsedProfile =
                JSON.parse(
                    savedProfile
                );


            studentProfile = {

                ...defaultStudentProfile,

                ...parsedProfile

            };


            updateStudentNavbar();

            updateStudentDashboard();

            updateStudentProfilePage();

        }
        catch (error) {

            console.error(
                "ClassFlow: Unable to refresh saved profile.",
                error
            );

        }

    }
);

function updateApplicationVersion() {

    if (
        typeof CLASSFLOW_CONFIG ===
        "undefined"
    ) {
        return;
    }


    setStudentText(
        "appVersion",
        `v${CLASSFLOW_CONFIG.version}`
    );

}