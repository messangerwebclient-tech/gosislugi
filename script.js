// language: JavaScript, file: script.js, target: мобильный браузер
// Данные, которые видны на экране паспорта. Правятся здесь.

const DATA = {
  fio: "МАМАЕВА УЛЬЯНА ВАЛЕРЬЕВНА",
  gender: "Женский",
  birthDate: "02.11.2008",           // ← дата рождения
  citizenship: "РОССИЯ",
  birthPlace: "г. Москва",
  passportNumber: "45 12 345678",    // ← серия и номер
  issuedBy: "ГУ МВД России по г.Москве",
  issueDate: "20.01.2023",           // ← дата выдачи
  departmentCode: "770-001",
  prevPassport: "45 12 345678",
};

function applyData(){
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  set("fio", DATA.fio);
  set("gender", DATA.gender);
  set("birthDate", DATA.birthDate);
  set("passportNumber", DATA.passportNumber);
  set("issueDate", DATA.issueDate);
  set("departmentCode", DATA.departmentCode);
  set("prevPassport", DATA.prevPassport);
}

// Живое время в статусбаре (если блок статусбара удалён — тихо выйдет)
function startClock(){
  const el = document.querySelector(".time");
  if(!el) return;
  const tick = () => {
    const d = new Date();
    const h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, "0");
    el.textContent = `${h}:${m}`;
  };
  tick();
  setInterval(tick, 15000);
}

// Плашка адреса сама уходит через 6 секунд
function autoHidePill(){
  const pill = document.getElementById("urlPill");
  if(!pill) return;
  setTimeout(() => { pill.style.display = "none"; }, 6000);
}

document.addEventListener("DOMContentLoaded", () => {
  applyData();
  startClock();
  autoHidePill();
});