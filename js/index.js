

let header = document.createElement("header");

header.innerHTML = `<div class="menu-logo">
      <div class="menu-logo-list"></div>
    </div>

    <div class="top-logo">
      <img src="../images/logo.png">
    </div>`;
    
document.body.appendChild(header);


let menu = document.createElement("div");

menu.className = "menu";
menu.innerHTML = `<div class="menu-logo">
      <img src="../images/logo.png">
    </div>

    <div class="menu-links">
      <ul>
        <li><a href="/index.html">Home</a></a></li>
        <li><a href="/pages/stopwatch.html">Stop Watch</a></li>
        <li><a href="/pages/alarm.html">Alarm</a></li>
        <li><a target="_blank" href="https://oldaloder.netlify.app/">About</i></a></li>
      </ul>
    </div>

    <div class="menu-social">
      <ul>
        <li><a target="_blank" href="https://www.facebook.com/abdulrahmaan2006"><i class="fa-brands fa-facebook-square"></i></a></li>
        <li><a target="_blank" href="https://instagram.com/_4rqm"><i class="fa-brands fa-instagram-square"></i></a></li>
        <li><a target="_blank" href="https://github.com/Aloder2006"><i class="fa-brands fa-github-square"></i></a></li>
      </ul>
    </div>`;
document.body.appendChild(menu);

let footer = document.createElement("footer");

footer.innerHTML = `<div class="to-up">
      <i class="fa-solid fa-arrow-up"></i>
    </div>
    <h2>&copy;2022 Abdulrahman Atef</h2>
    <span>v2.0</span>`;
    
document.body.appendChild(footer);


let menuLo = document.querySelector(".menu-logo");
let menuLi = document.querySelector(".menu");
let menuOpen = false;

let sections = document.querySelectorAll("section");


menuLo.addEventListener("click", () => {
  if (!menuOpen) {
    
    openMenu();
    sections.forEach((sec)=>{
      sec.addEventListener("click",()=>{
        closeMenu();
      });
    });
    window.onscroll = function(){
      closeMenu();
    };
    if (infoOpen) {
      removeInfo();
    };
  } else {
    closeMenu();
  }
});



function openMenu(){
  menuLi.style.left = "0";
    menuOpen = true;
    sections.forEach((sec) => {
      sec.style.filter = "brightness(40%)";
    });
};

function closeMenu(){
  menuLi.style.left = "-100%";
    menuOpen = false;
    sections.forEach((sec) => {
      sec.style.filter = "none";
    });
}


////////////
let scroolToUp = document.querySelector(".to-up");

scroolToUp.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});



