let dateBox = document.querySelector(".date");
let hrs = document.querySelector(".hour");
let min = document.querySelector(".minute");
let sec = document.querySelector(".second");

function Clock() {
  const CurrentTime = new Date();

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  let dayName = days[CurrentTime.getDay()];
  let date = CurrentTime.getDate();
  let monthName = months[CurrentTime.getMonth()];
  let year = CurrentTime.getFullYear();

  dateBox.innerHTML = `${dayName}, ${date}th ${monthName} ${year}`

  hrs.innerHTML = CurrentTime.getHours().toString().padStart(2, "0");
  min.innerHTML = CurrentTime.getMinutes().toString().padStart(2, "0");
  sec.innerHTML = CurrentTime.getSeconds().toString().padStart(2, "0");
}
Clock();
setInterval(() => {
  Clock();
}, 1000);
