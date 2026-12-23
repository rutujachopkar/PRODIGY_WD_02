let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function formatTime(ms) {
  let total = Math.floor(ms / 10);
  let centiseconds = total % 100;
  let seconds = Math.floor(total / 100) % 60;
  let minutes = Math.floor(total / 6000) % 60;
  let hours = Math.floor(total / 360000);

  return `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}.` +
    `${String(centiseconds).padStart(2, "0")}`;
}

function updateDisplay() {
  display.textContent = formatTime(
    elapsedTime + (running ? Date.now() - startTime : 0)
  );
}

document.getElementById("start").onclick = function () {
  if (!running) {
    startTime = Date.now();
    running = true;

    timer = setInterval(updateDisplay, 10);
  }
};

document.getElementById("pause").onclick = function () {
  if (running) {
    elapsedTime += Date.now() - startTime;
    running = false;
    clearInterval(timer);
    updateDisplay();
  }
};

document.getElementById("reset").onclick = function () {
  clearInterval(timer);
  running = false;
  elapsedTime = 0;
  startTime = 0;
  updateDisplay();
  laps.innerHTML = "";
};

document.getElementById("lap").onclick = function () {
  if (running) {
    const li = document.createElement("li");
    li.textContent = "Lap " +
      (laps.children.length + 1) + ": " +
      formatTime(elapsedTime + Date.now() - startTime);

    laps.appendChild(li);
  }
};