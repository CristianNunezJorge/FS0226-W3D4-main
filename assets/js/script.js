const now = new Date();
const getYear = now.getFullYear();
const getMonth = now.getMonth();

console.log(now);

const monthNames = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];

const dayNames = [
  "Domenica",
  "Lunedi",
  "Martedi",
  "Mercoledi",
  "Giovedi",
  "Venerdi",
  "Sabato",
];

//SCRIVIAMO IL NOME DEL MESE
const printCurrentMonth = () => {
  const title = document.querySelector("h1");
  const currentMonth = monthNames[getMonth];
  title.textContent = currentMonth;
};

printCurrentMonth();

const dayInMonth = () => {
  const lastDay = new Date(getYear, getMonth + 1, 0); //GLI STIAMO CHIEDENDO IL GIORNO 0 DEL MESE SUCCESSIVO, AD ESEMPIO LO ZERO GIUGNO DEL 2026 E CHE SARA IL 31 MAGGIO 2026
  console.log(lastDay);
  const numberofDays = lastDay.getDate();
  return numberofDays;
};
dayInMonth();

//creiamo la griglia

const createDays = (daysNumber) => {
  const calendaDiv = document.querySelector("#calendar");
  for (let i = 1; i <= daysNumber; i++) {
    const dayCelDiv = document.createElement("div");
    dayCelDiv.classList.add("day");
    dayCelDiv.addEventListener("click", function () {
      unselectAllaDays();
      dayCelDiv.classList.add("selected");
      changeMeetingDay(i);
    });

    //LE CELLE DOVRANNO ESSERE CLICCABILI(DA FARE)

    //creiamo il giorno
    const cellValue = document.createElement("h3");
    if (i === now.getDate()) {
      dayCelDiv.classList.add("currentDay");
    };

    //scriviamo la domenica in rosso

    let thisDay = new Date(getYear, getMonth, i);
    if (thisDay.getDay() === 0) {
      cellValue.classList.add("sunday");
    };

    //chiamiamo il nome del giorno

    let dayNumber = thisDay.getDay();
    let dayName = dayNames[dayNumber];
    cellValue.textContent = `${dayName} ${i}`;
    dayCelDiv.appendChild(cellValue);
    calendaDiv.appendChild(dayCelDiv);
  }
};

createDays(dayInMonth());

function unselectAllaDays() {
  const previusSelected = document.querySelector(".selected");
  if (previusSelected) {
    previusSelected.classList.remove("selected");
  }
};

function changeMeetingDay(i) {
  const newMeetingDay = document.querySelector("#newMeetingDay");
  newMeetingDay.value = i;
};
