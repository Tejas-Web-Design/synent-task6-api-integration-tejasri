/* ==========================================
   WeatherSphere Visual Effects Engine
========================================== */

class UI {

        static renderCurrentWeather(data){

    const weather =
    document.getElementById(
        "currentWeather"
    );

    const tempC =
    Math.round(data.main.temp);

    const tempF =
    Math.round(
        (tempC * 9/5)+32
    );

    weather.innerHTML = `

    <div class="weather-main">

        <div>

            <h2>${data.name}</h2>

            <h1>${tempC}°C</h1>

            <h3>${tempF}°F</h3>

            <p>
                ${data.weather[0].description}
            </p>

        </div>

        <div>

            <img
            src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png"
            width="120"
            >

        </div>

    </div>

    `;
}


static renderWeatherDetails(data){

    const details =
    document.getElementById(
        "weatherDetails"
    );

    details.innerHTML = `

<div class="detail-grid">

<div class="detail-item">
🤒 Feels Like
<strong>${Math.round(data.main.feels_like)}°C</strong>
</div>

<div class="detail-item">
💧 Humidity
<strong>${data.main.humidity}%</strong>
</div>

<div class="detail-item">
🌬 Wind
<strong>${data.wind.speed} m/s</strong>
</div>

<div class="detail-item">
🌡 Pressure
<strong>${data.main.pressure} hPa</strong>
</div>

<div class="detail-item">
👁 Visibility
<strong>${data.visibility/1000} km</strong>
</div>

</div>

`;
}

static renderSunriseSunset(data){

    const sun =
    document.getElementById(
        "sunriseSunset"
    );

    const sunrise =
    new Date(
        data.sys.sunrise * 1000
    ).toLocaleTimeString();

    const sunset =
    new Date(
        data.sys.sunset * 1000
    ).toLocaleTimeString();

    sun.innerHTML = `

    <div class="sun-item">

        🌅

        <h3>Sunrise</h3>

        <p>${sunrise}</p>

    </div>

    <div class="sun-item">

        🌇

        <h3>Sunset</h3>

        <p>${sunset}</p>

    </div>

    `;
}

static renderForecast(data){

    const container =
    document.getElementById(
        "forecastContainer"
    );

    container.innerHTML = "";

    const daily =
    data.list.filter(
        item =>
        item.dt_txt.includes(
            "12:00:00"
        )
    );

    daily.forEach(day=>{

        container.innerHTML += `

        <div class="forecast-day">

            <span>
            ${new Date(day.dt*1000)
            .toLocaleDateString(
                "en-US",
                {
                    weekday:"short"
                }
            )}
            </span>

            <span>
            ${Math.round(
                day.main.temp
            )}°C
            </span>

            <span>
            ${day.weather[0].main}
            </span>

        </div>

        `;
    });
}

static renderHourlyForecast(data){

    const hourly =
    document.getElementById(
        "hourlyForecast"
    );

    hourly.innerHTML = "";

    data.list
    .slice(0,8)
    .forEach(item => {

        hourly.innerHTML += `

        <div class="hour-card">

            <h4>
            ${new Date(item.dt * 1000)
                .toLocaleTimeString(
                    [],
                    {
                        hour: "numeric"
                    }
                )}
            </h4>

            <img
            src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png"
            width="60"
            >

            <h2>
            ${Math.round(item.main.temp)}°C
            </h2>

            <p>
            ${item.weather[0].main}
            </p>

        </div>

        `;
    });
}

static renderLifestyle(condition){

    document.getElementById(
        "lifestyleTips"
    ).innerHTML =
    LifestyleTips.get(
        condition
    );
}

static showLoading(){

    document
    .getElementById("loadingOverlay")
    .style.display = "flex";
}

static hideLoading(){

    document
    .getElementById("loadingOverlay")
    .style.display = "none";
}

static renderInsight(forecast){

    const insight =
    document.getElementById(
        "weatherInsight"
    );

    const nextHours =
    forecast.list.slice(0,6);

    const avgTemp =
    Math.round(

        nextHours.reduce(
            (sum,item)=>
            sum+item.main.temp,
            0
        )

        / nextHours.length
    );

    const condition =
    nextHours[0].weather[0].main;

    insight.innerHTML = `

    <p>
    Next 6 hours will be
    mostly ${condition.toLowerCase()}.
    </p>

    <br>

    <p>
    Average temperature:
    ${avgTemp}°C
    </p>

    <br>

    <p>
    Stay prepared for
    changing conditions.
    </p>

    `;
}

static renderAQI(data){

    const aqi =
    document.getElementById(
        "airQuality"
    );

    const value =
    data.list[0].main.aqi;

    const labels = {

        1:"Good",
        2:"Fair",
        3:"Moderate",
        4:"Poor",
        5:"Very Poor"
    };

    const colors = {

        1:"#27ae60",
        2:"#2ecc71",
        3:"#f1c40f",
        4:"#e67e22",
        5:"#e74c3c"
    };

    aqi.innerHTML = `

    <h1
    style="
    color:${colors[value]}
    ">
    ${labels[value]}
    </h1>

    <br>

    <div
    style="
    width:100%;
    height:12px;
    border-radius:20px;
    background:#ddd;
    overflow:hidden;
    ">

    <div
    style="
    width:${value*20}%;
    height:100%;
    background:${colors[value]};
    ">
    </div>

    </div>

    `;
}

}