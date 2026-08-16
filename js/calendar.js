function renderCalendar(){

const days=[
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday"
];

const times=[
"10:30",
"11:30",
"1:00",
"2:00",
"3:10",
"4:10"
];

let html="<div class='calendar-grid'>";

html+="<div class='calendar-header'>Time</div>";

days.forEach(day=>{

html+=`<div class="calendar-header">${day}</div>`;

});

times.forEach(time=>{

html+=`<div class="time-cell">${time}</div>`;

days.forEach(()=>{

html+=`<div class="calendar-cell"></div>`;

});

});

html+="</div>";

document.getElementById("calendarGrid").innerHTML=html;

}