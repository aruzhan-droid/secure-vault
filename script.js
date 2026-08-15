const ACCESS_CODE = "0509";

const loginScreen = document.getElementById("loginScreen");
const vaultScreen = document.getElementById("vaultScreen");
const codeInput = document.getElementById("codeInput");
const enterButton = document.getElementById("enterButton");
const error = document.getElementById("error");
const clock = document.getElementById("clock");
const contentClock = document.getElementById("contentClock");
const elapsed = document.getElementById("elapsed");

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const suffix = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  const time = `${String(hours).padStart(2, "0")}:${minutes}:${seconds} ${suffix}`;
  clock.textContent = time;
  contentClock.textContent = time;
}

updateClock();
setInterval(updateClock, 1000);

let openedAt = null;

function updateElapsed() {
  if (!openedAt) return;

  const totalSeconds = Math.floor((Date.now() - openedAt) / 1000);
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");

  elapsed.textContent = `${h}:${m}:${s}`;
}

function unlock() {
  if (codeInput.value === ACCESS_CODE) {
    error.classList.remove("show");
    openedAt = Date.now();

    loginScreen.classList.add("hidden");
    vaultScreen.classList.remove("hidden");

    updateElapsed();
  } else {
    error.classList.add("show");
    codeInput.classList.remove("shake");
    void codeInput.offsetWidth;
    codeInput.classList.add("shake");
    codeInput.value = "";
    codeInput.focus();
  }
}

enterButton.addEventListener("click", unlock);

codeInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    unlock();
  }
});

setInterval(updateElapsed, 1000);
codeInput.focus();
