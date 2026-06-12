document.addEventListener(
    "DOMContentLoaded",
    init
);

function init(){

    const searchBtn =
    document.getElementById(
        "searchBtn"
    );

    searchBtn.addEventListener(
        "click",
        searchWeather
    );

    searchWeather();
}

async function searchWeather(){

    const city =
    document.getElementById("cityInput").value
    || "Hyderabad";

    try{

        UI.showLoading();

        const data =
        await WeatherAPI.getCurrentWeather(city);

        UI.renderCurrentWeather(data);

        UI.renderWeatherDetails(data);

        UI.renderSunriseSunset(data);

        const forecast =
        await WeatherAPI.getForecast(city);

        UI.renderForecast(forecast);

        UI.renderHourlyForecast(forecast);

        UI.renderInsight(forecast);

        const aqi =
        await WeatherAPI.getAirQuality(
            data.coord.lat,
            data.coord.lon
        );

        UI.renderAQI(aqi);

        UI.renderLifestyle(
            data.weather[0].main
        );

        WeatherEffects.update(
            data.weather[0].main
        );

        saveRecent(city);

        UI.hideLoading();

    }
    catch(error){

        UI.hideLoading();

        console.error(error);

        alert(error.message);
    }
}
function saveRecent(city){

    StorageManager.saveRecent(
        city
    );

    renderRecent();
}

function renderRecent(){

    const cities =
    StorageManager.getRecent();

    const list =
    document.getElementById(
        "recentSearches"
    );

    list.innerHTML = "";

    cities.forEach(city=>{

        const li =
        document.createElement("li");

        li.textContent = city;

        li.style.cursor =
        "pointer";

        li.onclick = ()=>{

            document.getElementById(
                "cityInput"
            ).value = city;

            searchWeather();
        };

        list.appendChild(li);
    });
}

document
.getElementById("locationBtn")
.addEventListener(
    "click",
    getCurrentLocationWeather
);

async function getCurrentLocationWeather(){

    if(!navigator.geolocation){

        alert(
            "Geolocation not supported"
        );

        return;
    }

    navigator.geolocation.getCurrentPosition(

        async(position)=>{

            const lat =
            position.coords.latitude;

            const lon =
            position.coords.longitude;

            const url =
            `${CONFIG.BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}`;

            const response =
            await fetch(url);

            const data =
            await response.json();

            UI.renderCurrentWeather(data);

            UI.renderWeatherDetails(data);

            UI.renderSunriseSunset(data);

        },

        ()=>{
            alert(
                "Location access denied"
            );
        }

    );
}