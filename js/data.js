/* =========================================================
   CLASSFLOW - SHARED DATA
========================================================= */

"use strict";

/* =========================================================
   DEFAULT STUDENT PROFILE
========================================================= */

const defaultStudentProfile = {
    name: "Student",
    department: "Information Technology",
    departmentShort: "IT Department",
    semester: "Semester 5",
    academicYear: "2026–27",
    batch: "B1",
    batchName: "Batch 1",
    rollNumber: "01",
    rollRange: "01 – 20",
    totalStudents: 80,
    batchStudents: 20,
    status: "Active",
    className: "IT"
};

/* =========================================================
   LOAD PROFILE FROM LOCAL STORAGE
========================================================= */

let studentProfile = {
    ...defaultStudentProfile
};

try {

    const savedProfile =
        localStorage.getItem(
            "classflow-student-profile"
        );


    if (savedProfile) {
        const parsedProfile =
            JSON.parse(savedProfile);

        if (
            parsedProfile &&
            typeof parsedProfile === "object"
        ) {

            studentProfile = {
                ...defaultStudentProfile,
                ...parsedProfile
            };

        }

    }

}
catch (error) {

    console.error(
        "ClassFlow: Unable to load saved student profile.",
        error
    );

}


/* =========================================================
   BATCH DATA
========================================================= */

const batchData = {

    B1: {
        name: "Batch 1",
        rollStart: "01",
        rollEnd: "20"
    },

    B2: {
        name: "Batch 2",
        rollStart: "21",
        rollEnd: "40"
    },

    B3: {
        name: "Batch 3",
        rollStart: "41",
        rollEnd: "60"
    },

    B4: {
        name: "Batch 4",
        rollStart: "61",
        rollEnd: "80"
    }

};