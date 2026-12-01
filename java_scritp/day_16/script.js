// // const apikey = "c085e1837def2562cc037fcf1cce1926"
// // const cityInput = document.getElementById("city-input")
// // const weatherbtn = document.getElementById("get-wether-btn")
// // const cityname = document.getElementById("city-name")
// // const temp = document.getElementById("temprature")
// // const humid = document.getElementById("humidity")
// // const desc = document.getElementById("description")
// // const foreinfo = document.getElementById("forecast-info")
// // const forecastL = document.getElementById("forecast-list")


// // weatherbtn.addwvwntlistener("click",getweather)

// // function weatherbtn(){
// //     const city = cityInput.value.trim();

// //     if(city ===""){
// //         alert("please enter a city name")
// //         return;
// //     }
// //     fetchweatherdata(city)
// // }
// // function fetchweatherdata(city){
// //     const currentweatherurl =`https://api.openweathermap.org/data/2.5/weather?Q=${city}&appid=${apikey}&units=metric`;
// // const forcasturl =`https://api.openweathermap.org/data/2.5/forcast?Q=${city}&appid=${apikey}&units=metric`;

// // fetch(currentweatherurl)
// // .then((Response)=>Response.json())
// // .then((data)=>{
// //     city.name.textcontent = `weather in ${data.name}`
// //     temperature.textcontent = `temprature : ${data.main.temp}`
// //     humidity.textcontent = `Humidity : ${data.main.humidity}`
// //     description.textcontent= `description${weather[0].description}`
// // })
// // }

// const apikey = "c085e1837def2562cc037fcf1cce1926";
// const cityInput = document.getElementById("city-input");
// const weatherBtn = document.getElementById("get-weather-btn"); // Updated ID
// const cityname = document.getElementById("city-name");
// const temp = document.getElementById("temperature");         // Updated ID
// const humid = document.getElementById("humidity");           // Updated ID
// const desc = document.getElementById("description");
// const foreinfo = document.getElementById("forecast-info");
// const forecastL = document.getElementById("forecast-list");    // Updated ID

// weatherBtn.addEventListener("click", handleWeatherClick);

// function handleWeatherClick() {
//   const city = cityInput.value.trim();

//   if (city === "") {
//     alert("Please enter a city name");
//     return;
//   }
//   fetchWeatherData(city);
// }

// function fetchWeatherData(city) {
//   const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;
//   const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;

//   // Fetch Current Weather
//   fetch(currentWeatherUrl)
//     .then((response) => {
//       if (!response.ok) throw new Error("City not found");
//       return response.json();
//     })
//     .then((data) => {
//       cityname.textContent = `Weather in ${data.name}`;
//       temp.textContent = `Temperature: ${Math.round(data.main.temp)}°C`;
//       humid.textContent = `Humidity: ${data.main.humidity}%`;
//       desc.textContent = `Description: ${data.weather[0].description}`;

//         // Fetch 5-Day Forecast
//   fetch(forecastUrl)
//     .then((response) => response.json())
//     .then((data) => {
//       displayforcast(data)
// })
//       }).catch(()=>{
//         alert();
//       })
//     }

    


// function displayforcast(forcastdata){
//   forecastL.innerHTML = "";

//   for(let i=0;i<forcastdata.list.length;i+=8){
//   //  dau is in hour interval , so 8 time give a full day

//   const displayforcast = forcastdata.list[i];
//   const listitems =document.createElement("li")
//    listitems.textContent = `${new data(forcastdata.dt*1000).toLocaleString()}-${displayforcast.main.temp}`
//   }
// }


    

const apikey = "c085e1837def2562cc037fcf1cce1926";
const cityInput = document.getElementById("city-input");
const weatherBtn = document.getElementById("get-weather-btn");
const cityname = document.getElementById("city-name");
const temp = document.getElementById("temperature");
const humid = document.getElementById("humidity");
const desc = document.getElementById("description");
const forecastL = document.getElementById("forecast-list");

weatherBtn.addEventListener("click", handleWeatherClick);

function handleWeatherClick() {
  const city = cityInput.value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }
  fetchWeatherData(city);
}

function fetchWeatherData(city) {
  const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;

  // Fetch Current Weather
  fetch(currentWeatherUrl)
    .then((response) => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then((data) => {
      cityname.textContent = `Weather in ${data.name}`;
      temp.textContent = `Temperature: ${Math.round(data.main.temp)}°C`;
      humid.textContent = `Humidity: ${data.main.humidity}%`;
      desc.textContent = `Description: ${data.weather[0].description}`;

      // Fetch 5-Day Forecast
      return fetch(forecastUrl);
    })
    .then((response) => {
      if (!response.ok) throw new Error("Forecast unavailable");
      return response.json();
    })
    .then((data) => {
      displayForecast(data);
    })
    .catch((error) => {
      alert(error.message || "Failed to fetch weather data");
    });
}

function displayForecast(forecastData) {
  forecastL.innerHTML = "";

  // Loop in 8-step increments (24h / 3h intervals = 8 increments per day)
  for (let i = 0; i < forecastData.list.length; i += 8) {
    const item = forecastData.list[i];
    
    // Format timestamp using valid Date object
    const dateObj = new Date(item.dt * 1000);
    const dateString = dateObj.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

    const listItem = document.createElement("li");
    listItem.textContent = `${dateString}: ${Math.round(item.main.temp)}°C - ${item.weather[0].description}`;
    
    // Append item to DOM
    forecastL.appendChild(listItem);
  }
}