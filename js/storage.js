/* ==========================================
   WeatherSphere Storage Manager
========================================== */

class StorageManager {

static saveTheme(theme){

localStorage.setItem(
"theme",
theme
);

}

static getTheme(){

return (
localStorage.getItem(
"theme"
)
|| "dark"
);

}

static saveRecent(city){

let cities =
JSON.parse(
localStorage.getItem(
"recentCities"
)
) || [];

cities = [
city,
...cities.filter(
c => c !== city
)
];

cities = cities.slice(0,5);

localStorage.setItem(
"recentCities",
JSON.stringify(cities)
);

}

static getRecent(){

return JSON.parse(
localStorage.getItem(
"recentCities"
)
) || [];

}

}