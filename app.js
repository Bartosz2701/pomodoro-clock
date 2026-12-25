const date = document.getElementById("date");
const clock = document.getElementById("clock");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const stopBtn = document.getElementById("stop");
const fiveMin = document.getElementById("five-min");
const fiveMinBtn = document.getElementById("five-min-btn");


// Data dzisiejsza

const dateNow = new Date();
const getYear = dateNow.getFullYear(); 
const getMonth = dateNow.getMonth() + 1;
const getDay = dateNow.getDate();
date.textContent = `${getDay}/${getMonth}/${getYear}`;

// Zegar

let time = 1500;
let timerId = null;

function updateTime () {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    clock.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
}
updateTime();
startBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = setInterval(() => {
        if (time <= 0) {
            clearInterval(timerId);
            return
        }
        time--;
        updateTime();
    }, 1000);
})

pauseBtn.addEventListener("click", () => {
    clearInterval(timerId)
});

stopBtn.addEventListener("click", () => {
    clearInterval(timerId);
    time = 1500;
    updateTime();
    clearInterval(timerPauseId);
    timePause= 300;
    updatePauseTime();
});

// 5 minut przerwy


let timePause = 300;
let timerPauseId = null;

function updatePauseTime () {
    const minutes = Math.floor(timePause / 60);
    const seconds = timePause % 60;
    fiveMin.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
}
updatePauseTime();
fiveMinBtn.addEventListener("click", () => {
    clearInterval(timerId);
    time = 1500;
    updateTime();
    clearInterval(timerPauseId);
    timerPauseId = setInterval(() => {
        if (timePause <= 0) {
            clearInterval(timerPauseId);
            return
        }
        timePause--;
        updatePauseTime();
    }, 1000);
})