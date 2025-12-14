var cityFormEl = document.querySelector("#city-form");
var cityInputEl = document.querySelector("#city-name");
var weatherContainerEl = document.querySelector("#weather-container");
var citySearchTerm = document.querySelector("#city-search-term");
var tempEl = document.querySelector("#temp");
var Cond = document.querySelector("#Cond");
var windEl = document.querySelector("#wind");
var air = document.querySelector("#air");
var playlistEl = document.querySelector("#playlist-container");
var iconEl = document.querySelector("#icon");

var getCityWeather = function (city) {
       var apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=c0acf9a2d1becd72a92787658f4ca1e7"

    fetch(apiUrl)
        .then(function (response) {
            if (response.ok) {
                return response.json();
            } else {
                alert("Error: " + response.statusText);
            }
        })
        .then(function (data) {
            if (!data) return;

            displayWeather(data);
            displayPlaylist(data);

            var lat = data.coord.lat;
            var lon = data.coord.lon;

            var uvUrl =
                "https://api.openweathermap.org/data/2.5/uvi?appid=c0acf9a2d1becd72a92787658f4ca1e7&lat=" +
                lat +
                "&lon=" +
                lon;

            fetch(uvUrl)
                .then(function (response) {
                    return response.json();
                })
                .then(function (uvData) {
                    displayUv(uvData.value);
                });
                 var aqiUrl =
                "https://api.openweathermap.org/data/2.5/air_pollution?lat=" +
                lat +
                "&lon=" +
                lon +
                "&appid=c0acf9a2d1becd72a92787658f4ca1e7";

            fetch(aqiUrl)
                .then(function (response) {
                    return response.json();
                })
                .then(function (aqiData) {
                    if (aqiData.list && aqiData.list.length > 0) {
                        displayAqi(aqiData.list[0]);
                    }
                })
                .catch(function (error) {
                    console.error("AQI fetch error:", error);
                });
        
        });
};

var formSubmitHandler = function (event) {
    event.preventDefault();

    var city = cityInputEl.value.trim();
    localStorage.setItem("city", JSON.stringify(city));

    if (city) {
        getCityWeather(city);
        cityInputEl.value = "";
    } else {
        alert("Please enter a city name.");
    }

    weatherContainerEl.classList.remove("hide");
};

var displayWeather = function (weather) {
    citySearchTerm.innerHTML =
        weather.name + " " + moment().format("MM/DD/YYYY");

    var iconCode = weather.weather[0].icon;
    var iconUrl =
        "https://openweathermap.org/img/w/" + iconCode + ".png";
    iconEl.setAttribute("src", iconUrl);

    // Kelvin → Celsius
    tempEl.innerHTML =
        (weather.main.temp - 273.15).toFixed(1) + "&deg; C";

   Cond.innerHTML = weather.weather[0].main;
    windEl.innerHTML = weather.wind.speed + " MPH";
};

var displayAqi = function (aqiData) {
    var aqi = aqiData.main.aqi; // AQI value from 1-5
    var pm25 = aqiData.components.pm2_5; // PM2.5 value
    var pm10 = aqiData.components.pm10; // PM10 value

    // AQI text labels
    var aqiLabels = {
        1: "Good",
        2: "Fair",
        3: "Moderate",
        4: "Poor",
        5: "Very Poor"
    };

    // Display AQI with label
    air.innerHTML =  aqiLabels[aqi];

    // Remove all AQI classes


    // Optional: Log detailed pollutant data to console
    console.log("Air Quality Details:", {
        AQI: aqi,
        PM2_5: pm25,
        PM10: pm10,
        CO: aqiData.components.co,
        NO2: aqiData.components.no2,
        O3: aqiData.components.o3
    });
};
var displayPlaylist = function (weather) {
    var main = weather.weather[0].main;
    var icon = weather.weather[0].icon;

    if (main === "Clouds") {
        playlistEl.innerHTML = `<iframe class="spotify" src="https://open.spotify.com/embed/playlist/0gkNFS5NKEO32illt0eyeF" allow="encrypted-media"></iframe>`;
    } else if (main === "Thunderstorm") {
        playlistEl.innerHTML = `<iframe class="spotify" src="https://open.spotify.com/embed/playlist/0bQLlEp1rwCO06qzmuBsBN" allow="encrypted-media"></iframe>`;
    } else if (main === "Drizzle") {
        playlistEl.innerHTML = `<iframe class="spotify" src="https://open.spotify.com/embed/playlist/0tjLWaFVAVegrqTXyqrhSD" allow="encrypted-media"></iframe>`;
    } else if (main === "Rain") {
        playlistEl.innerHTML = `<iframe class="spotify" src="https://open.spotify.com/embed/playlist/3LndYn1dDYsphyFzTXbc0g" allow="encrypted-media"></iframe>`;
    } else if (main === "Snow") {
        playlistEl.innerHTML = `<iframe class="spotify" src="https://open.spotify.com/embed/playlist/4PH4kPc5WhaKH9kuuoJaqw" allow="encrypted-media"></iframe>`;
    } else if (icon === "50d" || icon === "50n") {
        playlistEl.innerHTML = `<iframe class="spotify" src="https://open.spotify.com/embed/playlist/7MEHlX41yRvYb50BAdXJnw" allow="encrypted-media"></iframe>`;
    } else if (main === "Clear") {
        playlistEl.innerHTML = `<iframe class="spotify" src="https://open.spotify.com/embed/playlist/4lAojdxdGSj4WQrX6Xr7w7" allow="encrypted-media"></iframe>`;
    }
};

cityFormEl.addEventListener("submit", formSubmitHandler);
