/* =========================================================
   CLASSFLOW - PROFILE SETTINGS
========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const editButton = document.getElementById("editProfileButton");

  const editSection = document.getElementById("profileEditSection");

  const form = document.getElementById("profileEditForm");

  const cancelButton = document.getElementById("cancelProfileEdit");

  const message = document.getElementById("profileSaveMessage");

  if (!editSection || !form) {
    return;
  }

  /* =================================================
           LOAD CURRENT PROFILE INTO FORM
        ================================================= */

  function loadFormValues() {
    const nameInput = document.getElementById("editName");

    const rollInput = document.getElementById("editRollNumber");

    const batchInput = document.getElementById("editBatch");

    const semesterInput = document.getElementById("editSemester");

    if (nameInput) {
      nameInput.value = studentProfile.name;
    }

    if (rollInput) {
      rollInput.value = studentProfile.rollNumber;
    }

    if (batchInput) {
      batchInput.value = studentProfile.batch;
    }

    if (semesterInput) {
      semesterInput.value = studentProfile.semester;
    }
  }

  /* =================================================
           OPEN EDIT SECTION
        ================================================= */

  function openEditSection() {
    loadFormValues();

    editSection.hidden = false;

    if (message) {
      message.textContent = "";

      message.className = "profile-save-message";
    }

    /*
     * Scroll only when user arrived
     * through Profile Settings.
     */

    setTimeout(function () {
      editSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }

  /* =================================================
           EDIT PROFILE BUTTON
        ================================================= */

  if (editButton) {
    editButton.addEventListener("click", function () {
      openEditSection();
    });
  }

  /* =================================================
           PROFILE SETTINGS HASH
        ================================================= */

  function checkSettingsHash() {
    if (window.location.hash === "#settings") {
      openEditSection();
    }
  }

  /*
   * Check immediately.
   */

  checkSettingsHash();

  /*
   * Also support changing the hash
   * without reloading the page.
   */

  window.addEventListener("hashchange", checkSettingsHash);

  /* =================================================
           CANCEL
        ================================================= */

  if (cancelButton) {
    cancelButton.addEventListener("click", function () {
      editSection.hidden = true;

      form.reset();
    });
  }

  /* =================================================
           SAVE
        ================================================= */

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();

      return;
    }

    const nameInput = document.getElementById("editName");

    const rollInput = document.getElementById("editRollNumber");

    const batchInput = document.getElementById("editBatch");

    const semesterInput = document.getElementById("editSemester");

    const newName = nameInput.value.trim();

    const newRoll = rollInput.value.trim();

    const newBatch = batchInput.value;

    const newSemester = semesterInput.value;

    /* =================================================
                   VALIDATE NAME
                ================================================= */

    if (newName.length < 2) {
      showMessage("Please enter a valid name.", "error");

      return;
    }

    /* =================================================
                   VALIDATE ROLL
                ================================================= */

    if (!/^\d{2}$/.test(newRoll)) {
      showMessage("Roll number must contain exactly 2 digits.", "error");

      return;
    }

    /* =================================================
                   GET BATCH
                ================================================= */

    const selectedBatchData = batchData[newBatch];

    if (!selectedBatchData) {
      showMessage("Please select a valid batch.", "error");

      return;
    }

    /* =================================================
                   VALIDATE ROLL / BATCH
                ================================================= */

    const rollNumber = parseInt(newRoll, 10);

    const minRoll = parseInt(selectedBatchData.rollStart, 10);

    const maxRoll = parseInt(selectedBatchData.rollEnd, 10);

    if (rollNumber < minRoll || rollNumber > maxRoll) {
      showMessage(
        `Roll number must be between ${selectedBatchData.rollStart} and ${selectedBatchData.rollEnd} for ${selectedBatchData.name}.`,
        "error",
      );

      return;
    }

    /* =================================================
                   UPDATE PROFILE OBJECT
                ================================================= */

    studentProfile.name = newName;

    studentProfile.rollNumber = newRoll;

    studentProfile.batch = newBatch;

    studentProfile.batchName = selectedBatchData.name;

    studentProfile.rollRange = `${selectedBatchData.rollStart} – ${selectedBatchData.rollEnd}`;

    studentProfile.batchStudents = 20;

    studentProfile.semester = newSemester;

    /* =================================================
                   SAVE
                ================================================= */

    const saved = saveStudentProfile(studentProfile);

    if (!saved) {
      showMessage("Unable to save your profile.", "error");

      return;
    }

    /* =================================================
   UPDATE CURRENT PAGE
================================================= */

    if (typeof updateStudentNavbar === "function") {
      updateStudentNavbar();
    }

    if (typeof updateStudentDashboard === "function") {
      updateStudentDashboard();
    }

    if (typeof updateProfilePage === "function") {
      updateProfilePage();
    }

    showMessage("Profile saved successfully.", "success");

    /*
     * Remove #settings after a
     * successful save.
     */

    if (window.location.hash === "#settings") {
      history.replaceState(null, "", "profile.html");
    }

    setTimeout(function () {
      editSection.hidden = true;
    }, 1200);
  });

  /* =================================================
           MESSAGE
        ================================================= */

  function showMessage(text, type) {
    if (!message) {
      return;
    }

    message.textContent = text;

    message.className = `profile-save-message ${type}`;
  }
});
