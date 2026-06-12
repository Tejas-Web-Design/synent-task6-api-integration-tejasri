class WeatherAPI {

    static async getCurrentWeather(city) {

        const url =
        `${CONFIG.BASE_URL}/weather?q=${city}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}`;

        const response =
        await fetch(url);

        if(!response.ok){
            throw new Error(
                "City not found"
            );
        }

        return await response.json();
    }

   static async getForecast(city){

    const url =
    `${CONFIG.BASE_URL}/forecast?q=${city}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}`;

    const response =
    await fetch(url);

    return await response.json();
}

static async getAirQuality(
    lat,
    lon
){

    const url =

    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}`;

    const response =
    await fetch(url);

    return await response.json();
}
   

}