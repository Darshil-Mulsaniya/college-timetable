/* =========================================================
   CLASSFLOW - PROFILE PAGE
========================================================= */

"use strict";


document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* =================================================
           SAFETY CHECK
        ================================================= */

        if (
            typeof studentProfile === "undefined"
        ) {

            console.error(
                "studentProfile data was not found."
            );

            return;

        }


        /* =================================================
           HELPER
        ================================================= */

        function setText(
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


        /* =================================================
           PROFILE IDENTITY
        ================================================= */

        setText(
            "profilePageName",
            studentProfile.name
        );


        setText(
            "profilePageDepartment",
            studentProfile.department
        );


        setText(
            "profilePageSemester",
            studentProfile.semester
        );


        setText(
            "profilePageBatch",
            studentProfile.batchName
        );


        setText(
            "profilePageRollNumber",
            `Roll No. ${studentProfile.rollNumber}`
        );


        setText(
            "profilePageAcademicYear",
            studentProfile.academicYear
        );


        /* =================================================
           PERSONAL INFORMATION
        ================================================= */

        setText(
            "profileFullName",
            studentProfile.name
        );


        setText(
            "profilePersonalRoll",
            studentProfile.rollNumber
        );


        setText(
            "profilePersonalDepartment",
            studentProfile.department
        );


        setText(
            "profileStatus",
            studentProfile.status
        );


        /* =================================================
           ACADEMIC INFORMATION
        ================================================= */

        setText(
            "profileAcademicDepartment",
            studentProfile.department
        );


        setText(
            "profileAcademicSemester",
            studentProfile.semester
        );


        setText(
            "profileAcademicBatch",
            studentProfile.batchName
        );


        setText(
            "profileAcademicRollRange",
            `Roll No. ${studentProfile.rollRange}`
        );


        setText(
            "profileAcademicYear",
            studentProfile.academicYear
        );


        /* =================================================
           CLASS OVERVIEW
        ================================================= */

        setText(
            "profileTotalStudents",
            studentProfile.totalStudents
        );


        setText(
            "profileBatchStudents",
            studentProfile.batchStudents
        );


        setText(
            "profileClassName",
            studentProfile.className
        );


    }
);