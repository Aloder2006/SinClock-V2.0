timeSpan = document.querySelector(".utc-time-s");


setInterval(() => {
  let difDate = new Date();

  let h, m, s;

  h = difDate.getUTCHours();
  m = difDate.getUTCMinutes();
  s = difDate.getUTCSeconds();
  ampm = "AM";

  if (h >= 12) {
    h = h - 12;
    ampm = "PM";
  }

  h = h == 0 ? h = 12 : h;

  h = h < 10 ? `0${h}` : h;
  m = m < 10 ? `0${m}` : m;
  s = s < 10 ? `0${s}` : s;

  timeSpan.innerText = `${h}:${m}:${s} ${ampm}`;
}, 1000);



//////////
let countryTimeSec = document.querySelector(".country-times");


let countries = [
  { "name": "Algeria", "code": "DZ", "phone": 213, "symbol": "دج", "capital": "Algiers", "currency": "DZD", "continent": "Africa", "offset": "+1" },
  { "name": "Argentina", "code": "AR", "phone": 54, "symbol": "$", "capital": "Buenos Aires", "currency": "ARS", "continent": "South America", "offset": "-3" },
  { "name": "Australia", "code": "AU", "phone": 61, "symbol": "$", "capital": "Canberra", "currency": "AUD", "continent": "Oceania", "offset": "+8" },
  { "name": "Austria", "code": "AT", "phone": 43, "symbol": "€", "capital": "Vienna", "currency": "EUR", "continent": "Europe", "offset": "+2" },
  { "name": "Bahrain", "code": "BH", "phone": 973, "symbol": ".د.ب", "capital": "Manama", "currency": "BHD", "continent": "Asia", "offset": "+3" },
  { "name": "Belgium", "code": "BE", "phone": 32, "symbol": "€", "capital": "Brussels", "currency": "EUR", "continent": "Europe", "offset": "+2" },
  { "name": "Brazil", "code": "BR", "phone": 55, "symbol": "R$", "capital": "Brasilia", "currency": "BRL", "continent": "South America", "offset": "-4" },
  { "name": "Bulgaria", "code": "BG", "phone": 359, "symbol": "Лв.", "capital": "Sofia", "currency": "BGN", "continent": "Europe", "offset": "+3" },
  { "name": "Canada", "code": "CA", "phone": 1, "symbol": "$", "capital": "Ottawa", "currency": "CAD", "continent": "North America", "offset": "-4" },
  { "name": "China", "code": "CN", "phone": 86, "symbol": "¥", "capital": "Beijing", "currency": "CNY", "continent": "Asia", "offset": "+8" },
  { "name": "Comoros", "code": "KM", "phone": 269, "symbol": "CF", "capital": "Moroni", "currency": "KMF", "continent": "Africa", "offset": "+3" },
  { "name": "Denmark", "code": "DK", "phone": 45, "symbol": "Kr.", "capital": "Copenhagen", "currency": "DKK", "continent": "Europe", "offset": "+2" },
  { "name": "Djibouti", "code": "DJ", "phone": 253, "symbol": "Fdj", "capital": "Djibouti", "currency": "DJF", "continent": "Africa", "offset": "+3" },
  { "name": "Egypt", "code": "EG", "phone": 20, "symbol": "ج.م", "capital": "Cairo", "currency": "EGP", "continent": "Africa", "offset": "+2" },
  { "name": "Finland", "code": "FI", "phone": 358, "symbol": "€", "capital": "Helsinki", "currency": "EUR", "continent": "Europe", "offset": "+3" },
  { "name": "France", "code": "FR", "phone": 33, "symbol": "€", "capital": "Paris", "currency": "EUR", "continent": "Europe", "offset": "+2" },
  { "name": "Georgia", "code": "GE", "phone": 995, "symbol": "ლ", "capital": "Tbilisi", "currency": "GEL", "continent": "Asia", "offset": "+3" },
  { "name": "Germany", "code": "DE", "phone": 49, "symbol": "€", "capital": "Berlin", "currency": "EUR", "continent": "Europe", "offset": "+2" },
  { "name": "Greece", "code": "GR", "phone": 30, "symbol": "€", "capital": "Athens", "currency": "EUR", "continent": "Europe", "offset": "+3" },
  { "name": "Hong Kong", "code": "HK", "phone": 852, "symbol": "$", "capital": "Hong Kong", "currency": "HKD", "continent": "Asia", "offset": "+8" },
  { "name": "India", "code": "IN", "phone": 91, "symbol": "₹", "capital": "New Delhi", "currency": "INR", "continent": "Asia", "offset": "+5.5" },
  { "name": "Indonesia", "code": "ID", "phone": 62, "symbol": "Rp", "capital": "Jakarta", "currency": "IDR", "continent": "Asia", "offset": "+7" },
  { "name": "Iran", "code": "IR", "phone": 98, "symbol": "﷼", "capital": "Tehran", "currency": "IRR", "continent": "Asia", "offset": "+4.5" },
  { "name": "Iraq", "code": "IQ", "phone": 964, "symbol": "د.ع", "capital": "Baghdad", "currency": "IQD", "continent": "Asia", "offset": "+3" },
  { "name": "Ireland", "code": "IE", "phone": 353, "symbol": "€", "capital": "Dublin", "currency": "EUR", "continent": "Europe", "offset": "+1" },
  { "name": "Italy", "code": "IT", "phone": 39, "symbol": "€", "capital": "Rome", "currency": "EUR", "continent": "Europe", "offset": "+2" },
  { "name": "Japan", "code": "JP", "phone": 81, "symbol": "¥", "capital": "Tokyo", "currency": "JPY", "continent": "Asia", "offset": "+9" },
  { "name": "Jordan", "code": "JO", "phone": 962, "symbol": "ا.د", "capital": "Amman", "currency": "JOD", "continent": "Asia", "offset": "+3" },
  { "name": "Kuwait", "code": "KW", "phone": 965, "symbol": "ك.د", "capital": "Kuwait City", "currency": "KWD", "continent": "Asia", "offset": "+3" },
  { "name": "Lebanon", "code": "LB", "phone": 961, "symbol": "£", "capital": "Beirut", "currency": "LBP", "continent": "Asia", "offset": "+3" },
  { "name": "Libyan", "code": "LY", "phone": 218, "symbol": "د.ل", "capital": "Tripolis", "currency": "LYD", "continent": "Africa", "offset": "+2" },
  { "name": "Malaysia", "code": "MY", "phone": 60, "symbol": "RM", "capital": "Kuala Lumpur", "currency": "MYR", "continent": "Asia", "offset": "+8" },
  { "name": "Mexico", "code": "MX", "phone": 52, "symbol": "$", "capital": "Mexico City", "currency": "MXN", "continent": "North America", "offset": "-7" },
  { "name": "Moldova", "code": "MD", "phone": 373, "symbol": "L", "capital": "Chisinau", "currency": "MDL", "continent": "Europe", "offset": "+3" },
  { "name": "Morocco", "code": "MA", "phone": 212, "symbol": "DH", "capital": "Rabat", "currency": "MAD", "continent": "Africa", "offset": "+1" },
  { "name": "Nepal", "code": "NP", "phone": 977, "symbol": "₨", "capital": "Kathmandu", "currency": "NPR", "continent": "Asia", "offset": "+5.75" },
  { "name": "New Zealand", "code": "NZ", "phone": 64, "symbol": "$", "capital": "Wellington", "currency": "NZD", "continent": "Oceania", "offset": "+12" },
  { "name": "Norway", "code": "NO", "phone": 47, "symbol": "kr", "capital": "Oslo", "currency": "NOK", "continent": "Europe", "offset": "+2" },
  { "name": "Oman", "code": "OM", "phone": 968, "symbol": ".ع.ر", "capital": "Muscat", "currency": "OMR", "continent": "Asia", "offset": "+4" },
  { "name": "Pakistan", "code": "PK", "phone": 92, "symbol": "₨", "capital": "Islamabad", "currency": "PKR", "continent": "Asia", "offset": "+5" },
  { "name": "Palestinian", "code": "PS", "phone": 970, "symbol": "₪", "capital": "East Jerusalem", "currency": "ILS", "continent": "Asia", "offset": "+3" },
  { "name": "Philippines", "code": "PH", "phone": 63, "symbol": "₱", "capital": "Manila", "currency": "PHP", "continent": "Asia", "offset": "+8" },
  { "name": "Poland", "code": "PL", "phone": 48, "symbol": "zł", "capital": "Warsaw", "currency": "PLN", "continent": "Europe", "offset": "+2" },
  { "name": "Portugal", "code": "PT", "phone": 351, "symbol": "€", "capital": "Lisbon", "currency": "EUR", "continent": "Europe", "offset": "+1" },
  { "name": "Qatar", "code": "QA", "phone": 974, "symbol": "ق.ر", "capital": "Doha", "currency": "QAR", "continent": "Asia", "offset": "+3" },
  { "name": "Russian", "code": "RU", "phone": 70, "symbol": "₽", "capital": "Moscow", "currency": "RUB", "continent": "Asia", "offset": "+3" },
  { "name": "Saudi Arabia", "code": "SA", "phone": 966, "symbol": "﷼", "capital": "Riyadh", "currency": "SAR", "continent": "Asia", "offset": "+3" },
  { "name": "Senegal", "code": "SN", "phone": 221, "symbol": "CFA", "capital": "Dakar", "currency": "XOF", "continent": "Africa", "offset": "+0" },
  { "name": "Seychelles", "code": "SC", "phone": 248, "symbol": "SRe", "capital": "Victoria", "currency": "SCR", "continent": "Africa", "offset": "+4" },
  { "name": "Singapore", "code": "SG", "phone": 65, "symbol": "$", "capital": "Singapur", "currency": "SGD", "continent": "Asia", "offset": "+8" },
  { "name": "Somalia", "code": "SO", "phone": 252, "symbol": "Sh.so.", "capital": "Mogadishu", "currency": "SOS", "continent": "Africa", "offset": "+3" },
  { "name": "South Africa", "code": "ZA", "phone": 27, "symbol": "R", "capital": "Pretoria", "currency": "ZAR", "continent": "Africa", "offset": "+2" },
  { "name": "Spain", "code": "ES", "phone": 34, "symbol": "€", "capital": "Madrid", "currency": "EUR", "continent": "Europe", "offset": "+2" },
  { "name": "Sudan", "code": "SD", "phone": 249, "symbol": ".س.ج", "capital": "Khartoum", "currency": "SDG", "continent": "Africa", "offset": "+2" },
  { "name": "Swaziland", "code": "SZ", "phone": 268, "symbol": "E", "capital": "Mbabane", "currency": "SZL", "continent": "Africa", "offset": "+2" },
  { "name": "Sweden", "code": "SE", "phone": 46, "symbol": "kr", "capital": "Stockholm", "currency": "SEK", "continent": "Europe", "offset": "+2" },
  { "name": "Syrian", "code": "SY", "phone": 963, "symbol": "LS", "capital": "Damascus", "currency": "SYP", "continent": "Asia", "offset": "+3" },
  { "name": "Thailand", "code": "TH", "phone": 66, "symbol": "฿", "capital": "Bangkok", "currency": "THB", "continent": "Asia", "offset": "+7" },
  { "name": "Tunisia", "code": "TN", "phone": 216, "symbol": "ت.د", "capital": "Tunis", "currency": "TND", "continent": "Africa", "offset": "+1" },
  { "name": "Turkey", "code": "TR", "phone": 90, "symbol": "₺", "capital": "Ankara", "currency": "TRY", "continent": "Asia", "offset": "+3" },
  { "name": "Ukraine", "code": "UA", "phone": 380, "symbol": "₴", "capital": "Kiev", "currency": "UAH", "continent": "Europe", "offset": "+3" },
  { "name": "Emirates", "code": "AE", "phone": 971, "symbol": "إ.د", "capital": "Abu Dhabi", "currency": "AED", "continent": "Asia", "offset": "+4" },
  { "name": "United Kingdom", "code": "GB", "phone": 44, "symbol": "£", "capital": "London", "currency": "GBP", "continent": "Europe", "offset": "+1" },
  { "name": "United States", "code": "US", "phone": 1, "symbol": "$", "capital": "Washington", "currency": "USD", "continent": "North America", "offset": "-4" },
  { "name": "Yemen", "code": "YE", "phone": 967, "symbol": "﷼", "capital": "Sanaa", "currency": "YER", "continent": "Asia", "offset": "+3" }
];

function calcTime(offset) {
  var b = new Date();
  var utc = b.getTime() + (b.getTimezoneOffset() * 60000);
  var nd = new Date(utc + (3600000 * offset));

  let h = nd.getHours();
  let m = nd.getMinutes();
  pmam = "AM";

  if (h >= 12) {
    h = h - 12;
    pmam = "PM";
  }

  h = h == 0 ? h = 12 : h;

  h = h < 10 ? `0${h}` : h;
  m = m < 10 ? `0${m}` : m;


  return `<span>${h}:${m} ${pmam}</span>`;
}

let infoOpen = false;
let infoBox;

countries.forEach((coun) => {
  let infoCoun = document.createElement("div");
  infoCoun.className = "coun-info";
  ////////////////
  let flag = document.createElement("img");
  flag.setAttribute("src", `./flags/${coun.code}.png`);
  ////////////////
  let countryNameH = document.createElement("h2");
  countryNameH.innerText = coun.name;
  ////////////////
  let timeBox = document.createElement("div");
  timeBox.className = "time-box";
  timeBox.innerHTML = calcTime(coun.offset);
  ////////////////
  countryTimeSec.appendChild(infoCoun);
  infoCoun.appendChild(flag);
  infoCoun.appendChild(countryNameH);
  infoCoun.appendChild(timeBox);


  /////////////

  infoCoun.addEventListener("click", () => {
    if (!infoOpen) {
      if (menuOpen) {
        closeMenu();
      };
      openInfo(coun);
      window.onscroll = function(){
        removeInfo();
      };
      sections[0].addEventListener("click",()=>{
        removeInfo();
      })
      console.log(sections[0]);
    } else {
      removeInfo();
    };

  });
  /////////////
});

/////////

function openInfo(coun) {
  infoBox = document.createElement("div");

  infoBox.className = "country-info";
  sections.forEach((sec) => {
    sec.style.filter = "brightness(45%)";
  });
  infoBox.innerHTML = `
    <img src="./flags/${coun.code}.png">
    <h2>${coun.name}</h2>
    <div class="info">
    <p>Capital: <span>${coun.capital}</span></p>
    <p>Currency: <span style="font-family: 'Cairo', sans-serif;">${coun.symbol}</span></p>
    <p>Continent: <span>${coun.continent}</span></p>
    <p>Phone: <span>+${coun.phone}</span></p>
    <p>Symbol: <span>${coun.code}</span></p>
    </div>
      `;
  document.body.appendChild(infoBox);
  infoOpen = true;
};

function removeInfo() {
  sections.forEach((sec) => {
    sec.style.filter = "none";
  });
  infoBox.remove();
  infoOpen = false;
}

