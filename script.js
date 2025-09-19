const monthNames = [
  "Январь","Февраль","Март","Апрель","Май","Июнь",
  "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"
];

let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth();

// Список привычек
const habits = [
  "Подъём в 5:00",
  "Ложиться в 21:30",
  "Не спать после обеда",
  "Anki учить слова 30 мин",
  "30 дней без игр и без сладкого",
  "слушать 30 мин  Немецкий"
];

// Генерация ID на основе названия
function generateId(title) {
  return title.toLowerCase().replace(/\s+/g, "_");
}

// Рендер одного календаря привычки
function renderCalendar(title) {
  const container = document.getElementById("calendars");

  const calendarWrapper = document.createElement("div");
  calendarWrapper.classList.add("calendar");

  const h2 = document.createElement("h2");
  h2.textContent = title;
  calendarWrapper.appendChild(h2);

  const grid = document.createElement("div");
  grid.classList.add("calendar-grid");
  calendarWrapper.appendChild(grid);

  container.appendChild(calendarWrapper);

  const storageKey = generateId(title);
  let dayStatus = JSON.parse(localStorage.getItem(storageKey)) || {};

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  for (let i = 1; i <= daysInMonth; i++) {
    const day = document.createElement("div");
    day.classList.add("day");
    day.textContent = i;

    const key = `${currentYear}-${currentMonth}-${i}`;

    if (dayStatus[key] === "success") day.classList.add("success");
    if (dayStatus[key] === "fail") day.classList.add("fail");

    day.addEventListener("click", () => {
      if (day.classList.contains("success")) {
        day.classList.remove("success");
        day.classList.add("fail");
        dayStatus[key] = "fail";
      } else if (day.classList.contains("fail")) {
        day.classList.remove("fail");
        delete dayStatus[key];
      } else {
        day.classList.add("success");
        dayStatus[key] = "success";
      }

      localStorage.setItem(storageKey, JSON.stringify(dayStatus));
    });

    grid.appendChild(day);
  }
}

// Рендер всех календарей
function renderAllCalendars() {
  document.getElementById("monthLabel").textContent =
    `${monthNames[currentMonth]} ${currentYear}`;

  // очищаем контейнер перед рендером
  document.getElementById("calendars").innerHTML = "";

  habits.forEach(title => renderCalendar(title));
}

// Навигация по месяцам
document.getElementById("prevBtn").addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderAllCalendars();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderAllCalendars();
});

// Первый рендер
renderAllCalendars();
