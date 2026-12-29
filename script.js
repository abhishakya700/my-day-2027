const holidays = {
  "2027-01-14": { name: "Makar Sankranti", type: "festival" },
  "2027-01-15": { name: "Pongal", type: "festival" },
  "2027-01-26": { name: "Republic Day", type: "holiday" },

  "2027-02-11": { name: "Basant Panchami", type: "festival" },
  "2027-03-06": { name: "Maha Shivratri", type: "festival" },
  "2027-03-22": { name: "Holi / Holika Dahan", type: "festival" },
  "2027-03-23": { name: "Holi", type: "festival" },

  "2027-04-07": { name: "Gudi Padwa / Chaitra Navratri", type: "festival" },
  "2027-04-14": { name: "Ambedkar Jayanti / Baisakhi", type: "mp-holiday" },
  "2027-04-15": { name: "Ram Navami", type: "festival" },
  "2027-04-20": { name: "Hanuman Jayanti", type: "festival" },

  "2027-05-09": { name: "Akshaya Tritiya", type: "festival" },
  "2027-06-16": { name: "Muharram", type: "mp-holiday" },
  "2027-07-05": { name: "Rath Yatra", type: "festival" },
  "2027-07-18": { name: "Guru Purnima", type: "festival" },

  "2027-08-15": { name: "Independence Day", type: "holiday" },
  "2027-08-17": { name: "Raksha Bandhan", type: "festival" },
  "2027-08-25": { name: "Janmashtami", type: "festival" },

  "2027-09-04": { name: "Ganesh Chaturthi", type: "festival" },
  "2027-09-14": { name: "Anant Chaturdashi", type: "festival" },
  "2027-09-30": { name: "Sharad Navratri Begins", type: "festival" },

  "2027-10-07": { name: "Durga Ashtami", type: "festival" },
  "2027-10-09": { name: "Dussehra", type: "festival" },
  "2027-10-18": { name: "Karwa Chauth", type: "festival" },
  "2027-10-27": { name: "Dhanteras", type: "festival" },
  "2027-10-28": { name: "Narak Chaturdashi", type: "festival" },
  "2027-10-29": { name: "Diwali / Deepawali", type: "festival" },
  "2027-10-30": { name: "Govardhan Puja", type: "festival" },
  "2027-10-31": { name: "Bhai Dooj", type: "festival" },

  "2027-11-04": { name: "Chhath Puja", type: "festival" },
  "2027-11-14": { name: "Guru Nanak Jayanti", type: "mp-holiday" },

  "2027-12-25": { name: "Christmas", type: "festival" }
};

let selectedDate = new Date();

const $ = id => document.getElementById(id);

function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function showDate() {
  const key = dateKey(selectedDate);
  const holiday = holidays[key];

  $("monthYear").textContent =
    selectedDate.toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric"
    }).toUpperCase();

  $("dayNumber").textContent =
    String(selectedDate.getDate()).padStart(2, "0");

  $("weekday").textContent =
    selectedDate.toLocaleDateString("en-IN", {
      weekday: "long"
    }).toUpperCase();

  $("fullDate").textContent =
    selectedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  $("holidayBadge").textContent =
  holiday ? (
    holiday.type === "mp-holiday"
      ? "MP GOVERNMENT HOLIDAY"
      : holiday.type === "holiday"
      ? "NATIONAL HOLIDAY"
      : "FESTIVAL"
  ) : "";

  $("holidayName").textContent =
    holiday ? holiday.name : "";
    const celebrationMessages = {
    "Republic Day": "Celebrating the spirit of our Constitution! 🇮🇳",
    "Independence Day": "Freedom is our greatest blessing! 🇮🇳",
    "Diwali / Deepawali": "May your life shine with happiness and light! 🪔",
    "Holi": "May your life be filled with beautiful colours! 🌈",
    "Christmas": "Wishing you joy, peace and happiness! 🎄",
    "Makar Sankranti": "May this festival bring happiness and prosperity! ☀️"
};

$("celebrationMessage") && (
    $("celebrationMessage").textContent =
    holiday ? (
        celebrationMessages[holiday.name] ||
        `Wishing you happiness on ${holiday.name}! 🎉`
    ) : ""
);

  $("holidayBadge").style.display =
    holiday ? "block" : "none";

  $("holidayName").style.display =
    holiday ? "block" : "none";

  renderCalendar();
}

function renderCalendar() {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  $("calendarMonth").textContent =
    new Date(year, month, 1).toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric"
    });

  const grid = $("calendarGrid");
  grid.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    const blank = document.createElement("div");
    blank.className = "empty";
    grid.appendChild(blank);
  }

  for (let day = 1; day <= totalDays; day++) {
    const date = new Date(year, month, day);
    const key = dateKey(date);
    const holiday = holidays[key];

    const cell = document.createElement("button");
    cell.className = "calendar-day";
    cell.textContent = day;

    if (date.getDay() === 0) {
      cell.classList.add("sunday");
    }

    if (holiday) {
  if (holiday.type === "mp-holiday") {
    cell.classList.add("green");
  } else if (holiday.type === "holiday") {
    cell.classList.add("pink");
  } else {
    cell.classList.add("yellow");
  }

  cell.title = holiday.name;
}

    if (key === dateKey(selectedDate)) {
      cell.classList.add("selected");
    }

    cell.addEventListener("click", () => {
      selectedDate = date;
      showDate();
    });

    grid.appendChild(cell);
  }
}

$("prevDay").addEventListener("click", () => {
  selectedDate.setDate(selectedDate.getDate() - 1);
  showDate();
});

$("nextDay").addEventListener("click", () => {
  selectedDate.setDate(selectedDate.getDate() + 1);
  showDate();
});

$("today").addEventListener("click", () => {
  selectedDate = new Date();
  showDate();
});

$("prevMonth").addEventListener("click", () => {
  selectedDate = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth() - 1,
    1
  );
  showDate();
});

$("nextMonth").addEventListener("click", () => {
  selectedDate = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth() + 1,
    1
  );
  showDate();
});

showDate();
function updateLiveClock() {
    const clock = document.getElementById("liveClock");

    if (!clock) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });
}

updateLiveClock();
setInterval(updateLiveClock, 1000);
function celebrateHoliday() {
    const badge = document.getElementById("holidayBadge");

    if (!badge) return;

    if (badge.textContent.trim() !== "") {
        document.body.classList.add("holiday-celebration");
    } else {
        document.body.classList.remove("holiday-celebration");
    }
}

setInterval(celebrateHoliday, 1000);
