/* ==========================================
   WeatherSphere Lifestyle Engine
========================================== */

class LifestyleTips{

    static get(condition){

        if(condition==="Rain"){

            return `
            ☔ Carry Umbrella<br>
            🚗 Avoid Car Wash<br>
            ⚠ Wet Roads
            `;
        }

        if(condition==="Clear"){

            return `
            ☀ Use Sunscreen<br>
            🏖 Great For Travel<br>
            🚶 Perfect Walking Weather
            `;
        }

        if(condition==="Clouds"){

            return `
            ☁ Pleasant Conditions<br>
            🚴 Great For Cycling<br>
            🌳 Nice Outdoor Weather
            `;
        }

        return `
        🌤 Weather Looks Stable
        `;
    }
}