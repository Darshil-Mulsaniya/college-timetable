/* =========================================================
   CLASSFLOW - TIMETABLE
========================================================= */

let timetableData = null;

let selectedBatch = "B1";

let currentView = "week";

/* =========================================================
   CONSTANTS
========================================================= */

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/* =========================================================
   LOAD JSON
========================================================= */

async function loadTimetable() {
  try {
    const response = await fetch("data/timetable.json");

    if (!response.ok) {
      throw new Error(`Unable to load timetable.json (${response.status})`);
    }

    timetableData = await response.json();

    console.log("Timetable loaded:", timetableData);

    initializeTimetable();
  } catch (error) {
    console.error("Timetable loading error:", error);

    showTimetableError();
  }
}

/* =========================================================
   INITIALIZE
========================================================= */

function initializeTimetable() {
  setupBatchButtons();

  setupViewButtons();

  renderTimetable();

  updateDashboard();
}

/* =========================================================
   BATCH BUTTONS
========================================================= */

function setupBatchButtons() {
  const buttons = document.querySelectorAll(".batch-button");

  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      const batch = this.dataset.batch;

      if (!batch) {
        return;
      }

      selectedBatch = batch;

      /* Remove active */

      buttons.forEach((btn) => {
        btn.classList.remove("active");
      });

      /* Add active */

      this.classList.add("active");

      /* Render */

      renderTimetable();

      updateDashboard();
    });
  });
}

/* =========================================================
   VIEW BUTTONS
========================================================= */

function setupViewButtons() {
  const weekButton = document.getElementById("weekViewButton");

  const todayButton = document.getElementById("todayViewButton");

  if (!weekButton || !todayButton) {
    console.warn("View buttons were not found.");

    return;
  }

  /* -----------------------------------------
       WEEK
    ----------------------------------------- */

  weekButton.addEventListener("click", function () {
    currentView = "week";

    updateViewButtons();

    renderTimetable();
  });

  /* -----------------------------------------
       TODAY
    ----------------------------------------- */

  todayButton.addEventListener("click", function () {
    currentView = "today";

    updateViewButtons();

    renderTimetable();
  });
}

/* =========================================================
   UPDATE VIEW BUTTONS
========================================================= */

function updateViewButtons() {
  const weekButton = document.getElementById("weekViewButton");

  const todayButton = document.getElementById("todayViewButton");

  if (!weekButton || !todayButton) {
    return;
  }

  weekButton.classList.toggle("active", currentView === "week");

  todayButton.classList.toggle("active", currentView === "today");
}

/* =========================================================
   RENDER TIMETABLE
========================================================= */

function renderTimetable() {
  const container = document.getElementById("calendarGrid");

  if (!container) {
    console.error("calendarGrid element was not found.");

    return;
  }

  if (!timetableData) {
    return;
  }

  let html = "";

  /* -----------------------------------------
       WEEK VIEW
    ----------------------------------------- */

  if (currentView === "week") {
    html = `

            <div class="timetable-scroll">

                <div class="timetable-grid">

                    ${renderHeader()}

                    ${renderPeriods()}

                    ${renderBreaks()}

                </div>

            </div>

        `;
  } else {

  /* -----------------------------------------
       TODAY VIEW
    ----------------------------------------- */
    html = renderTodayView();
  }

  container.innerHTML = html;
}

/* =========================================================
   TODAY VIEW
========================================================= */

function renderTodayView() {
  const today = getTodayName();

  const daySchedule = getDaySchedule(today);

  let html = `

        <div class="today-timetable">

            <div class="today-header">

                <div>

                    <span class="section-eyebrow">
                        TODAY
                    </span>

                    <h3>
                        ${today}
                    </h3>

                    <p>
                        Your schedule for today
                    </p>

                </div>

                <div class="today-date">

                    <i class="bi bi-calendar-event"></i>

                    ${formatTodayDate()}

                </div>

            </div>

            <div class="today-list">

    `;

  /* -----------------------------------------
       NO CLASSES
    ----------------------------------------- */

  if (!daySchedule || daySchedule.length === 0) {
    html += `

            <div class="today-empty">

                <div class="empty-icon">

                    <i class="bi bi-calendar-check"></i>

                </div>

                <h3>
                    No classes today
                </h3>

                <p>
                    You don't have any scheduled
                    lectures today.
                </p>

            </div>

        `;
  } else {

  /* -----------------------------------------
       SCHEDULE
    ----------------------------------------- */
    daySchedule.forEach((item) => {
      html += renderTodayItem(item);
    });
  }

  html += `

            </div>

        </div>

    `;

  return html;
}

/* =========================================================
   GET TODAY NAME
========================================================= */

function getTodayName() {
  const today =
      new Date();

  return today.toLocaleDateString(
      "en-US",
      {
          weekday: "long"
      }
  );

  // TEMPORARY TEST
//   return "Wednesday";
}

/* =========================================================
   FORMAT TODAY DATE
========================================================= */

function formatTodayDate() {
  const today = new Date();

  return today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/* =========================================================
   GET DAY SCHEDULE
========================================================= */

function getDaySchedule(day) {
  if (!timetableData || !Array.isArray(timetableData.periods)) {
    return [];
  }

  const result = [];

  timetableData.periods.forEach((period) => {
    const lecture = getLecture(day, period.id);

    /*
                If this period is part of a
                multi-period lecture, only add
                the lecture when we reach its
                starting period.
            */

    if (lecture && lecture.period === period.id) {
      result.push({
        type: "lecture",

        period: period,

        lecture: lecture,
      });
    }
  });

  /*
        Add breaks from JSON.
    */

  if (Array.isArray(timetableData.breaks)) {
    timetableData.breaks.forEach((breakItem) => {
      const period = timetableData.periods.find(
        (p) => p.id === breakItem.afterPeriod,
      );

      if (!period) {
        return;
      }

      result.push({
        type: "break",

        afterPeriod: breakItem.afterPeriod,

        breakItem: breakItem,
      });
    });
  }

  /*
        Sort everything by period.
    */

  result.sort((a, b) => {
    const periodA = a.type === "lecture" ? a.period.id : a.afterPeriod;

    const periodB = b.type === "lecture" ? b.period.id : b.afterPeriod;

    return periodA - periodB;
  });

  return result;
}

/* =========================================================
   RENDER TODAY ITEM
========================================================= */

function renderTodayItem(item) {
  /* -----------------------------------------
       BREAK
    ----------------------------------------- */

  if (item.type === "break") {
    return renderTodayBreak(item.breakItem);
  }

  /* -----------------------------------------
       LECTURE
    ----------------------------------------- */

  const lecture = item.lecture;

  const period = item.period;

  let content = "";

  let typeClass = "";

  if (lecture.type === "theory") {
    typeClass = "theory-cell";

    content = renderTheoryLecture(lecture);
  } else if (lecture.type === "tutorial") {
    typeClass = "tutorial-cell";

    content = renderTutorialLecture(lecture);
  } else if (lecture.type === "lab") {
    typeClass = "lab-cell";

    content = renderLabLecture(lecture);
  }

  const endPeriod = lecture.endPeriod || lecture.period;

  const durationText =
    lecture.endPeriod && lecture.endPeriod > lecture.period
      ? `Periods ${lecture.period} – ${lecture.endPeriod}`
      : `Period ${lecture.period}`;

  return `

        <div
            class="
                today-lecture
                ${typeClass}
            "
        >

            <div class="today-period">

                <span class="period-number">
                    ${period.id}
                </span>

                <strong>
                    ${formatTime(period.start)}
                </strong>

                <small>
                    ${formatTime(getEndTimeForLecture(lecture, endPeriod))}
                </small>

                <span class="today-period-label">
                    ${durationText}
                </span>

            </div>


            <div class="today-lecture-content">

                ${content}

            </div>

        </div>

    `;
}

/* =========================================================
   RENDER TODAY BREAK
========================================================= */

function renderTodayBreak(breakItem) {
  const isRecess = breakItem.type === "recess";

  const icon = isRecess ? "bi-cup-hot-fill" : "bi-clock-fill";

  const breakClass = isRecess ? "recess" : "short-break";

  return `

        <div
            class="
                today-break
                ${breakClass}
            "
        >

            <div class="today-break-icon">

                <i class="bi ${icon}"></i>

            </div>


            <div>

                <strong>
                    ${breakItem.title}
                </strong>

                <span>

                    ${breakItem.startTime}
                    –
                    ${breakItem.endTime}

                </span>

            </div>

        </div>

    `;
}

/* =========================================================
   GET END TIME FOR LECTURE
========================================================= */

function getEndTimeForLecture(lecture, endPeriod) {
  const period = timetableData.periods.find((p) => p.id === endPeriod);

  if (period) {
    return period.end;
  }

  /*
        Fallback to the starting
        period's end time.
    */

  const startPeriod = timetableData.periods.find(
    (p) => p.id === lecture.period,
  );

  return startPeriod ? startPeriod.end : "";
}

/* =========================================================
   HEADER
========================================================= */

function renderHeader() {
  let html = `

        <div
            class="time-header"
            style="
                grid-column: 1;
                grid-row: 1;
            "
        >
            TIME
        </div>

    `;

  DAYS.forEach((day, index) => {
    const shortDay = day.substring(0, 3);

    const column = index + 2;

    html += `

            <div
                class="day-header"
                style="
                    grid-column: ${column};
                    grid-row: 1;
                "
            >

                <span class="day-short">
                    ${shortDay}
                </span>

                <strong>
                    ${day}
                </strong>

            </div>

        `;
  });

  return html;
}

/* =========================================================
   GET GRID ROW FOR PERIOD
========================================================= */

/*
    Header = row 1

    Period 1 = row 2
    Period 2 = row 3

    Recess = row 4

    Period 3 = row 5
    Period 4 = row 6

    Short Break = row 7

    Period 5 = row 8
    Period 6 = row 9
    Period 7 = row 10
*/

function getGridRow(period) {
  const breakCountBefore = {
    1: 0,

    2: 0,

    3: 1,

    4: 1,

    5: 2,

    6: 2,

    7: 2,
  };

  return period + 1 + (breakCountBefore[period] || 0);
}

/* =========================================================
   GET BREAK ROW
========================================================= */

function getBreakGridRow(afterPeriod) {
  /*
        Recess after Period 2
        ---------------------
        Period 1 = row 2
        Period 2 = row 3
        Recess   = row 4

        Short break after Period 4
        --------------------------
        Period 4 = row 6
        Break    = row 7
    */

  return getGridRow(afterPeriod) + 1;
}

/* =========================================================
   RENDER BREAKS
========================================================= */

function renderBreaks() {
  let html = "";

  if (!timetableData || !Array.isArray(timetableData.breaks)) {
    return html;
  }

  timetableData.breaks.forEach((breakItem) => {
    const gridRow = getBreakGridRow(breakItem.afterPeriod);

    html += renderBreakRow(breakItem, gridRow);
  });

  return html;
}

/* =========================================================
   RENDER BREAK ROW
========================================================= */

function renderBreakRow(breakItem, gridRow) {
  const breakClass = breakItem.type === "recess" ? "recess" : "short-break";

  const icon =
    breakItem.type === "recess" ? "bi-cup-hot-fill" : "bi-clock-fill";

  const title =
    breakItem.title ||
    (breakItem.type === "recess" ? "Recess" : "10 Min Break");

  const startTime = breakItem.startTime || "";

  const endTime = breakItem.endTime || "";

  return `

        <div
            class="timetable-break ${breakClass}"
            style="
                grid-column: 1 / -1;
                grid-row: ${gridRow};
            "
        >

            <i class="bi ${icon}"></i>

            <span>

                <strong>
                    ${title}
                </strong>

                <small>
                    ${startTime} – ${endTime}
                </small>

            </span>

        </div>

    `;
}

/* =========================================================
   PERIODS
========================================================= */

function renderPeriods() {
  let html = "";

  /*
        Keeps track of periods already occupied
        by a multi-period lecture.
    */

  const occupied = {};

  if (!timetableData || !Array.isArray(timetableData.periods)) {
    return html;
  }

  timetableData.periods.forEach((period) => {
    /*
                Calculate the actual CSS grid row.

                This is important because Recess
                and Short Break occupy their own
                grid rows.
            */

    const gridRow = getGridRow(period.id);

    /* -----------------------------------------
               TIME CELL
            ----------------------------------------- */

    html += `

                <div
                    class="time-cell"
                    style="
                        grid-column: 1;
                        grid-row: ${gridRow};
                    "
                >

                    <span class="period-number">
                        ${period.id}
                    </span>

                    <strong>
                        ${formatTime(period.start)}
                    </strong>

                    <small>
                        ${formatTime(period.end)}
                    </small>

                </div>

            `;

    /* -----------------------------------------
               DAYS
            ----------------------------------------- */

    DAYS.forEach((day, dayIndex) => {
      const key = `${day}-${period.id}`;

      /*
                        Already occupied by a previous
                        multi-period lecture.
                    */

      if (occupied[key]) {
        return;
      }

      const lecture = getLecture(day, period.id);

      const column = dayIndex + 2;

      /* ---------------------------------
                       EMPTY CELL
                    --------------------------------- */

      if (!lecture) {
        html += `

                            <div
                                class="lecture-cell empty"
                                style="
                                    grid-column: ${column};
                                    grid-row: ${gridRow};
                                "
                            >

                                <span>—</span>

                            </div>

                        `;

        return;
      }

      /* ---------------------------------
                       MULTI-PERIOD LECTURE
                    --------------------------------- */

      const startPeriod = lecture.period;

      const endPeriod = lecture.endPeriod || lecture.period;

      const rowSpan = endPeriod - startPeriod + 1;

      /*
                        Mark following periods
                        as occupied.

                        Example:

                        P1 + P2

                        P1 renders the card.
                        P2 is marked occupied.
                    */

      if (endPeriod > startPeriod) {
        for (let p = startPeriod + 1; p <= endPeriod; p++) {
          occupied[`${day}-${p}`] = true;
        }
      }

      /* ---------------------------------
                       RENDER LECTURE
                    --------------------------------- */

      html += renderLectureCell(
        day,
        period.id,
        lecture,
        rowSpan,
        column,
        gridRow,
      );
    });
  });

  return html;
}

/* =========================================================
   FIND LECTURE
========================================================= */

function getLecture(day, period) {
  if (!timetableData || !Array.isArray(timetableData.schedule)) {
    return null;
  }

  return timetableData.schedule.find((lecture) => {
    const start = lecture.period;

    const end = lecture.endPeriod || lecture.period;

    return lecture.day === day && period >= start && period <= end;
  });
}

/* =========================================================
   LECTURE CELL
========================================================= */

function renderLectureCell(day, period, lecture, rowSpan = 1, column, gridRow) {
  if (!lecture) {
    return `

            <div
                class="lecture-cell empty"
                style="
                    grid-column: ${column};
                    grid-row: ${gridRow};
                "
            >

                <span>—</span>

            </div>

        `;
  }

  let content = "";

  let typeClass = "";

  /* -----------------------------------------
       THEORY
    ----------------------------------------- */

  if (lecture.type === "theory") {
    typeClass = "theory-cell";

    content = renderTheoryLecture(lecture);
  } else if (lecture.type === "tutorial") {

  /* -----------------------------------------
       TUTORIAL
    ----------------------------------------- */
    typeClass = "tutorial-cell";

    content = renderTutorialLecture(lecture);
  } else if (lecture.type === "lab") {

  /* -----------------------------------------
       LAB
    ----------------------------------------- */
    typeClass = "lab-cell";

    content = renderLabLecture(lecture);
  } else {

  /* -----------------------------------------
       UNKNOWN TYPE
    ----------------------------------------- */
    typeClass = "theory-cell";

    content = `

            <div class="lecture-type">
                CLASS
            </div>

            <div class="lecture-subject">
                ${lecture.subject || "—"}
            </div>

        `;
  }

  /* -----------------------------------------
       FINAL CELL
    ----------------------------------------- */

  return `

        <div
            class="
                lecture-cell
                ${typeClass}
                ${rowSpan > 1 ? "multi-period" : ""}
            "
            style="
                grid-column: ${column};
                grid-row: ${gridRow} / span ${rowSpan};
            "
        >

            ${content}

        </div>

    `;
}

/* =========================================================
   THEORY
========================================================= */

function renderTheoryLecture(lecture) {
  const subject = getSubject(lecture.subject);

  const faculty = getFaculty(lecture.faculty);

  return `

        <div class="lecture-type">
            THEORY
        </div>


        <div class="lecture-subject">

            ${subject ? subject.code : lecture.subject}

        </div>


        <div class="lecture-name">

            ${subject ? subject.name : ""}

        </div>


        <div class="lecture-info">

            <span>

                <i class="bi bi-person-fill"></i>

                ${faculty ? faculty.code : lecture.faculty}

            </span>


            <span>

                <i class="bi bi-door-open-fill"></i>

                ${lecture.room || "—"}

            </span>

        </div>

    `;
}

/* =========================================================
   TUTORIAL
========================================================= */

function renderTutorialLecture(lecture) {
  const subject = getSubject(lecture.subject);

  const faculty = getFaculty(lecture.faculty);

  let facultyNames = "";

  if (faculty) {
    facultyNames = faculty.code;
  } else {
    facultyNames = lecture.faculty || "";
  }

  /*
        Additional faculty
    */

  if (lecture.facultyAdditional && lecture.facultyAdditional.length > 0) {
    facultyNames += " + " + lecture.facultyAdditional.join(" + ");
  }

  return `

        <div class="lecture-type">
            TUTORIAL
        </div>


        <div class="lecture-subject">

            ${subject ? subject.code : lecture.subject}

        </div>


        <div class="lecture-name">

            ${subject ? subject.name : ""}

        </div>


        <div class="tutorial-faculty">

            <i class="bi bi-person-fill"></i>

            ${facultyNames}

        </div>


        <div class="lecture-info">

            <span>

                <i class="bi bi-door-open-fill"></i>

                ${lecture.room || "—"}

            </span>

        </div>

    `;
}

/* =========================================================
   LAB
========================================================= */

function renderLabLecture(lecture) {
  const group = findBatchGroup(lecture);

  if (!group) {
    return `

            <div class="lecture-type">
                LAB
            </div>


            <div class="lecture-subject">
                —
            </div>


            <div class="lecture-name">
                No batch information
            </div>

        `;
  }

  const subject = getSubject(group.subject);

  const faculty = getFaculty(group.faculty);

  return `

        <div class="lecture-type">
            LAB
        </div>


        <div class="lecture-subject">

            ${subject ? subject.code : group.subject}

        </div>


        <div class="lecture-name">

            ${subject ? subject.name : ""}

        </div>


        <div class="batch-tag">

            ${group.batches.join(" + ")}

        </div>


        <div class="lecture-info">

            <span>

                <i class="bi bi-person-fill"></i>

                ${faculty ? faculty.code : group.faculty}

            </span>


            <span>

                <i class="bi bi-door-open-fill"></i>

                ${group.room || "—"}

            </span>

        </div>

    `;
}

/* =========================================================
   FIND BATCH GROUP
========================================================= */

function findBatchGroup(lecture) {
  if (!lecture.groups) {
    return null;
  }

  return lecture.groups.find((group) => {
    return group.batches.includes(selectedBatch);
  });
}

/* =========================================================
   SUBJECT
========================================================= */

function getSubject(code) {
  if (!timetableData || !Array.isArray(timetableData.subjects)) {
    return null;
  }

  return timetableData.subjects.find((subject) => subject.code === code);
}

/* =========================================================
   FACULTY
========================================================= */

function getFaculty(code) {
  if (!timetableData || !Array.isArray(timetableData.faculty)) {
    return null;
  }

  return timetableData.faculty.find((faculty) => faculty.code === code);
}

/* =========================================================
   TIME FORMAT
========================================================= */

function formatTime(time) {
  if (!time) {
    return "";
  }

  const [hour, minute] = time.split(":").map(Number);

  const date = new Date();

  date.setHours(hour);

  date.setMinutes(minute);

  date.setSeconds(0);

  date.setMilliseconds(0);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

/* =========================================================
   ERROR
========================================================= */

function showTimetableError() {
  const container = document.getElementById("calendarGrid");

  if (!container) {
    return;
  }

  container.innerHTML = `

        <div class="timetable-error">

            <div class="error-icon">

                <i class="bi bi-exclamation-triangle-fill"></i>

            </div>


            <h3>
                Unable to load timetable
            </h3>


            <p>
                Please check the timetable data file.
            </p>

        </div>

    `;
}

/* =========================================================
   DASHBOARD
========================================================= */

/*
    Update all dashboard cards.
*/
function updateDashboard() {
  if (!timetableData) {
    return;
  }

  const today = getTodayName();

  updateHeroDate();

  updateCurrentLecture(today);

  updateNextLecture(today);

  updateDailyProgress(today);
}

/* =========================================================
   CURRENT LECTURE
========================================================= */

function updateCurrentLecture(day) {
  const card = document.querySelector(".current-card");

  if (!card) {
    return;
  }

  const title = card.querySelector("h3");

  const description = card.querySelector("p");

  const meta = card.querySelector(".lecture-meta");

  const liveBadge = document.getElementById("liveBadge");

  /*
        Sunday / day without timetable
    */

  if (!DAYS.includes(day)) {
    title.textContent = "No classes today";

    description.textContent = "There is no timetable for today.";

    updateLectureMeta(meta, "--:--", "--");

    if (liveBadge) {
      liveBadge.style.display = "none";
    }

    return;
  }

  const current = findCurrentLecture(day);

  /*
        No active lecture
    */

  if (!current) {
    title.textContent = "No active lecture";

    description.textContent = "Your current class will appear here.";

    updateLectureMeta(meta, "--:--", "--");

    if (liveBadge) {
      liveBadge.style.display = "none";
    }

    return;
  }

  /*
        Recess
    */

  if (current.type === "recess") {
    title.textContent = current.title;

    description.textContent = current.subtitle;

    updateLectureMeta(
      meta,
      `${current.startTime} – ${current.endTime}`,
      "Break",
    );

    if (liveBadge) {
      liveBadge.style.display = "none";
    }

    return;
  }

  /*
        Short break
    */

  if (current.type === "break") {
    title.textContent = current.title;

    description.textContent = current.subtitle;

    updateLectureMeta(
      meta,
      `${current.startTime} – ${current.endTime}`,
      "Break",
    );

    if (liveBadge) {
      liveBadge.style.display = "none";
    }

    return;
  }

  if (liveBadge) {
    liveBadge.style.display = "flex";
  }

  /*
        Normal lecture
    */

  const lecture = current.lecture;

  title.textContent = getLectureSubjectName(lecture);

  description.textContent = getLectureDescription(lecture);

  if (liveBadge) {
    liveBadge.style.display = "flex";
  }

  updateLectureMeta(
    meta,
    `${formatTime(current.startTime)} – ${formatTime(current.endTime)}`,
    getLectureRoom(lecture),
  );
}

/* =========================================================
   NEXT LECTURE
========================================================= */

function updateNextLecture(day) {
  const card = document.querySelector(
    ".summary-card:not(.current-card):not(.progress-card)",
  );

  if (!card) {
    return;
  }

  const title = card.querySelector("h3");

  const description = card.querySelector("p");

  const meta = card.querySelector(".lecture-meta");

  if (!DAYS.includes(day)) {
    title.textContent = "No upcoming lecture";

    description.textContent = "Your next class will appear here.";

    updateLectureMeta(meta, "--:--", "--");

    return;
  }

  const next = findNextLecture(day);

  if (!next) {
    title.textContent = "No upcoming lecture";

    description.textContent = "You've completed today's schedule.";

    updateLectureMeta(meta, "--:--", "--");

    return;
  }

  /*
        Break
    */

  if (next.type === "recess" || next.type === "break") {
    title.textContent = next.title;

    description.textContent = next.subtitle;

    updateLectureMeta(meta, `${next.startTime} – ${next.endTime}`, "Break");

    return;
  }

  /*
        Normal lecture
    */

  const lecture = next.lecture;

  title.textContent = getLectureSubjectName(lecture);

  description.textContent = getLectureDescription(lecture);

  updateLectureMeta(
    meta,
    `${formatTime(next.startTime)} – ${formatTime(next.endTime)}`,
    getLectureRoom(lecture),
  );
}

/* =========================================================
   CURRENT LECTURE FINDER
========================================================= */

function findCurrentLecture(day) {
  const now = getCurrentMinutes();

  /*
        Check breaks first.
    */

  const breakItem = findActiveBreak(now);

  if (breakItem) {
    return breakItem;
  }

  /*
        Check lectures.
    */

  const lectures = getUniqueDayLectures(day);

  for (const item of lectures) {
    if (now >= item.startMinutes && now < item.endMinutes) {
      return item;
    }
  }

  return null;
}

/* =========================================================
   NEXT LECTURE FINDER
========================================================= */

function findNextLecture(day) {
  const now = getCurrentMinutes();

  const items = getDayTimeline(day);

  /*
        Find the first item that
        starts after the current time.
    */

  for (const item of items) {
    if (item.startMinutes > now) {
      return item;
    }
  }

  return null;
}

/* =========================================================
   DAY TIMELINE
========================================================= */

function getDayTimeline(day) {
  const timeline = [];

  /*
        Lectures
    */

  const lectures = getUniqueDayLectures(day);

  lectures.forEach((lecture) => {
    timeline.push(lecture);
  });

  /*
        Breaks
    */

  if (Array.isArray(timetableData.breaks)) {
    timetableData.breaks.forEach((breakItem) => {
      const start = convertTimeToMinutes(breakItem.startTime);

      const end = convertTimeToMinutes(breakItem.endTime);

      if (start === null || end === null) {
        return;
      }

      timeline.push({
        type: breakItem.type === "recess" ? "recess" : "break",

        title: breakItem.title,

        subtitle: `${breakItem.startTime} – ${breakItem.endTime}`,

        startTime: breakItem.startTime,

        endTime: breakItem.endTime,

        startMinutes: start,

        endMinutes: end,
      });
    });
  }

  /*
        Sort by start time.
    */

  timeline.sort((a, b) => a.startMinutes - b.startMinutes);

  return timeline;
}

/* =========================================================
   UNIQUE DAY LECTURES
========================================================= */

function getUniqueDayLectures(day) {
  if (!timetableData || !Array.isArray(timetableData.schedule)) {
    return [];
  }

  const lectures = [];

  timetableData.schedule
    .filter((lecture) => lecture.day === day)
    .forEach((lecture) => {
      /*
                    Prevent duplicate rendering
                    for multi-period lectures.
                */

      if (lectures.some((existing) => existing.lecture === lecture)) {
        return;
      }

      const startPeriod = timetableData.periods.find(
        (period) => period.id === lecture.period,
      );

      if (!startPeriod) {
        return;
      }

      const endPeriodId = lecture.endPeriod || lecture.period;

      const endPeriod = timetableData.periods.find(
        (period) => period.id === endPeriodId,
      );

      if (!endPeriod) {
        return;
      }

      const startMinutes = convertTimeToMinutes(startPeriod.start);

      const endMinutes = convertTimeToMinutes(endPeriod.end);

      lectures.push({
        type: "lecture",

        lecture: lecture,

        startTime: startPeriod.start,

        endTime: endPeriod.end,

        startMinutes: startMinutes,

        endMinutes: endMinutes,
      });
    });

  return lectures;
}

/* =========================================================
   ACTIVE BREAK
========================================================= */

function findActiveBreak(currentMinutes) {
  if (!Array.isArray(timetableData.breaks)) {
    return null;
  }

  for (const breakItem of timetableData.breaks) {
    const start = convertTimeToMinutes(breakItem.startTime);

    const end = convertTimeToMinutes(breakItem.endTime);

    if (start === null || end === null) {
      continue;
    }

    if (currentMinutes >= start && currentMinutes < end) {
      return {
        type: breakItem.type === "recess" ? "recess" : "break",

        title: breakItem.title,

        subtitle: `${breakItem.startTime} – ${breakItem.endTime}`,

        startTime: breakItem.startTime,

        endTime: breakItem.endTime,

        startMinutes: start,

        endMinutes: end,
      };
    }
  }

  return null;
}

/* =========================================================
   CURRENT TIME
========================================================= */

function getCurrentMinutes() {
  const now = new Date();

  return now.getHours() * 60 + now.getMinutes();
}

/* =========================================================
   TIME TO MINUTES
========================================================= */

function convertTimeToMinutes(time) {
  if (!time) {
    return null;
  }

  /*
        Supports:

        09:00
        9:00
        12:30 PM
        03:10 PM
    */

  const value = time.trim().toUpperCase();

  /*
        12-hour format
    */

  const ampmMatch = value.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);

  if (ampmMatch) {
    let hour = parseInt(ampmMatch[1], 10);

    const minute = parseInt(ampmMatch[2], 10);

    const ampm = ampmMatch[3];

    if (ampm === "AM" && hour === 12) {
      hour = 0;
    }

    if (ampm === "PM" && hour !== 12) {
      hour += 12;
    }

    return hour * 60 + minute;
  }

  /*
        24-hour format
    */

  const match = value.match(/^(\d{1,2}):(\d{2})$/);

  if (!match) {
    return null;
  }

  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

/* =========================================================
   LECTURE SUBJECT
========================================================= */

function getLectureSubjectName(lecture) {
  /*
        Lab
    */

  if (lecture.type === "lab") {
    const group = findBatchGroup(lecture);

    if (!group) {
      return "Laboratory";
    }

    const subject = getSubject(group.subject);

    return subject ? subject.code : group.subject;
  }

  /*
        Theory / Tutorial
    */

  const subject = getSubject(lecture.subject);

  return subject ? subject.code : lecture.subject || "Lecture";
}

/* =========================================================
   LECTURE DESCRIPTION
========================================================= */

function getLectureDescription(lecture) {
  /*
        Lab
    */

  if (lecture.type === "lab") {
    const group = findBatchGroup(lecture);

    if (!group) {
      return "Laboratory";
    }

    const subject = getSubject(group.subject);

    return subject ? subject.name : "Laboratory";
  }

  /*
        Theory / Tutorial
    */

  const subject = getSubject(lecture.subject);

  return subject ? subject.name : lecture.type || "Lecture";
}

/* =========================================================
   LECTURE ROOM
========================================================= */

function getLectureRoom(lecture) {
  /*
        Lab room depends on batch.
    */

  if (lecture.type === "lab") {
    const group = findBatchGroup(lecture);

    return group ? group.room || "--" : "--";
  }

  return lecture.room || "--";
}

/* =========================================================
   UPDATE LECTURE META
========================================================= */

function updateLectureMeta(meta, time, room) {
  if (!meta) {
    return;
  }

  const spans = meta.querySelectorAll("span");

  if (spans.length >= 2) {
    spans[0].innerHTML = `

            <i class="bi bi-clock"></i>

            ${time}

        `;

    spans[1].innerHTML = `

            <i class="bi bi-geo-alt"></i>

            ${room}

        `;
  }
}

/* =========================================================
   DAILY PROGRESS
========================================================= */

function updateDailyProgress(day) {
  const card = document.querySelector(".progress-card");

  if (!card) {
    return;
  }

  const heading = card.querySelector("h3");

  const description = card.querySelector("p");

  const progressBar = card.querySelector(".progress-bar");

  /*
        Sunday / no timetable
    */

  if (!DAYS.includes(day)) {
    heading.textContent = "0 / 0";

    description.textContent = "No lectures today";

    if (progressBar) {
      progressBar.style.width = "0%";
    }

    return;
  }

  const lectures = getUniqueDayLectures(day);

  const total = lectures.length;

  const now = getCurrentMinutes();

  let completed = 0;

  lectures.forEach((item) => {
    if (item.endMinutes <= now) {
      completed++;
    }
  });

  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  heading.textContent = `${completed} / ${total}`;

  description.textContent = "Lectures completed today";

  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }
}

function updateHeroDate() {

    const today = new Date();

    const dayElement =
        document.getElementById("heroDay");

    const dateElement =
        document.getElementById("heroDate");

    const monthYearElement =
        document.getElementById("heroMonthYear");


    if (
        !dayElement ||
        !dateElement ||
        !monthYearElement
    ) {
        return;
    }


    dayElement.textContent =
        today.toLocaleDateString(
            "en-US",
            {
                weekday: "long"
            }
        );


    dateElement.textContent =
        today.toLocaleDateString(
            "en-US",
            {
                day: "2-digit"
            }
        );


    monthYearElement.textContent =
        today.toLocaleDateString(
            "en-US",
            {
                month: "long",
                year: "numeric"
            }
        );
}

/* =========================================================
   DASHBOARD AUTO REFRESH
========================================================= */

setInterval(() => {
  if (timetableData) {
    updateDashboard();
  }
}, 30000);

/* =========================================================
   START
========================================================= */

document.addEventListener("DOMContentLoaded", loadTimetable);
