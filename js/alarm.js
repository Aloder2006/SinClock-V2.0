let selectMenu = document.querySelectorAll("select");
let timeConta = document.querySelector(".time");
let alarmBtn = document.querySelector("button");
let notSetAlarm = document.querySelector("p");
let content = document.querySelector(".content");
let alarmTime,alarmSet = false;
let ringAlarm = new Audio("https://naghmatiphone.com/download/view/63195");
infoOpen = false;


for (i = 12; i > 0; i--) {
  i = i < 10 ? `0${i}` : i;
  let option = `<option value="${i}">${i}</option>`;
  selectMenu[0].firstElementChild.insertAdjacentHTML("afterend", option);
}

for (i = 59; i > 0; i--) {
  i = i < 10 ? `0${i}` : i;
  let option = `<option value="${i}">${i}</option>`;
  selectMenu[1].firstElementChild.insertAdjacentHTML("afterend", option);
}

for (i = 2; i > 0; i--) {
  let ampm = i == 1 ? "AM" : "PM";
  let option = `<option value="${ampm}">${ampm}</option>`;

  selectMenu[2].firstElementChild.insertAdjacentHTML("afterend", option);
}


setInterval(() => {
  let diffTime = new Date();

  let h, m, s, ampm;

  h = diffTime.getHours();
  m = diffTime.getMinutes();
  s = diffTime.getSeconds();
  ampm = "AM";

  if (h >= 12) {
    h = h - 12;
    ampm = "PM";
  }

  h = h == 0 ? h = 12 : h;

  h = h < 10 ? `0${h}` : h;
  m = m < 10 ? `0${m}` : m;
  s = s < 10 ? `0${s}` : s;
  
  timeConta.innerText = `${h}:${m}:${s} ${ampm}`;
  
  if(alarmTime == `${h}:${m} ${ampm}`){
  console.log("Ringing...");
  ringAlarm.play();
  };
},1000);

function setAlarm(){
  if(alarmSet){
    alarmTime = "";
    ringAlarm.pause();
    content.classList.remove("disable");
    alarmBtn.innerText = "Set Alarm";
    return alarmSet = false;
  };
  
  let time = `${selectMenu[0].value}:${selectMenu[1].value} ${selectMenu[2].value}`;
  
  if(time.includes("Hours") || time.includes("Minutes") || time.includes("PM/AM")){
    notSetAlarm.style.display = "block";
  } else {
    notSetAlarm.style.display = "none";
    content.classList.add("disable");
    alarmBtn.innerText = "Clear Alarm";
    alarmTime = time;
    alarmSet = true;
  };
}

alarmBtn.addEventListener("click",setAlarm);
