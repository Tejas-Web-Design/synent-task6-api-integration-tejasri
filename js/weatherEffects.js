/* ==========================================
   WeatherSphere Visual Effects Engine
========================================== */

class WeatherEffects{

    static update(condition){

        const bg =
        document.getElementById(
            "weatherBackground"
        );

        switch(condition){

            case "Clear":

                bg.style.background =
                "linear-gradient(to top,#4facfe,#00f2fe)";
                break;

            case "Clouds":

this.addClouds();

bg.style.background =
"linear-gradient(to top,#757f9a,#d7dde8)";

break;

            case "Rain":

                bg.style.background =
                "linear-gradient(to top,#232526,#414345)";
                break;

            case "Thunderstorm":

                bg.style.background =
                "linear-gradient(to top,#0f2027,#203a43,#2c5364)";
                break;

            default:

                bg.style.background =
                "linear-gradient(to top,#4facfe,#00f2fe)";
        }
    }

    static addClouds(){

    const bg =
    document.getElementById(
        "weatherBackground"
    );

    bg.innerHTML = "";

    for(let i=0;i<8;i++){

        const cloud =
        document.createElement(
            "div"
        );

        cloud.className =
        "cloud";

        cloud.style.top =
        Math.random()*80 + "%";

        cloud.style.animationDelay =
        i+"s";

        bg.appendChild(
            cloud
        );
    }
}
}