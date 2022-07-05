let seconds = 00;
let tens = 00;
let minutes = 00;
let started = false;
infoOpen = false;
let appendTens = document.getElementById("tens");
let appendSeconds = document.getElementById("seconds");
let appendMinutes = document.getElementById("minutes");

let startButton = document.getElementById("start");
let stopButton = document.getElementById("stop");
let resetButton = document.getElementById("reset");

let interval;

function startTimer() {
  tens++;

  appendTens.innerHTML = tens < 9 ? `0${tens}` : tens;

  if (tens > 99) {
    seconds++;
    appendSeconds.innerHTML = `0${seconds}`;
    tens = 0;
    appendTens.innerHTML = `0${0}`;
    if (seconds > 59) {
      minutes++;
      appendMinutes.innerHTML = `0${minutes}`;
      seconds = 0;
      appendSeconds.innerHTML = `0${0}`;
    }
  }
  if (seconds > 9) {
    appendSeconds.innerHTML = seconds;
  }

  if (minutes > 9) {
    appendMinutes.innerHTML = minutes;
  }
}

startButton.addEventListener("click", () => {
  if (!started) {
    interval = setInterval(startTimer, 10);
    started = true;
    stopButton.style.display = "block";
    resetButton.style.display = "block";
    startButton.style.display = "none";
  }

});

stopButton.addEventListener("click", () => {
  if (started) {
    clearInterval(interval);
    started = false;
    stopButton.innerHTML = "<i class=\"fa-solid fa-play\"></i>";
    resetButton.innerHTML = "<i class=\"fa-solid fa-stop\"></i>";
  } else {
    interval = setInterval(startTimer, 10);
    started = true;
    stopButton.innerHTML = "<i class=\"fa-solid fa-pause\"></i>";
    resetButton.innerHTML = "<i class=\"fa-solid fa-flag\"></i>";
  }
});

let roundsContainer = document.querySelector(".rounds-container");
let rounds;
let timeContainer = document.querySelector(".time");

let i = 0;

resetButton.addEventListener("click", () => {
  if (started ) {
    makeMark();
    roundsContainer.style.display = "flex";
    timeContainer.style.transform = "translateY(-140px)";
  } else {
    clearInterval(interval);
    tens = "00";
    seconds = "00";
    minutes = "00";
    appendSeconds.innerHTML = seconds;
    appendTens.innerHTML = tens;
    appendMinutes.innerHTML = minutes;
    started = false;
    stopButton.style.display = "none";
    resetButton.style.display = "none";
    startButton.style.display = "block";
    stopButton.innerHTML = "<i class=\"fa-solid fa-pause\"></i>";
    resetButton.innerHTML = "<i class=\"fa-solid fa-flag\"></i>";
    roundsContainer.style.display = "none";
    timeContainer.style.transform = "none";
    
    if (roundsContainer.childElementCount > 0) {
      rounds.forEach((el)=>{
      el.remove();
    });
    };
    i = 0;
  }
});



function makeMark() {
  ++i;
  
  let round = document.createElement("div");
  round.className = "round";
  round.innerHTML = `<span>${i = i < 10 ? `0${i}`: i}.</span> <span>${appendMinutes.innerText} : ${appendSeconds.innerText} : ${appendTens.innerText}</span>`;
  roundsContainer.appendChild(round);
  
  rounds = document.querySelectorAll(".round");
  
  roundsContainer.scrollBy({
    top: 99999999999999999,
    behavior : "smooth"
  });
}
