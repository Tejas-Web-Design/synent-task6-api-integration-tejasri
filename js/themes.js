/* ==========================================
   WeatherSphere Theme Manager
========================================== */

class ThemeManager{

    static init(){

        const theme =
        StorageManager.getTheme();

        document.body.className =
        theme;

        document
        .getElementById(
            "themeToggle"
        )
        .addEventListener(
            "click",
            this.toggleTheme
        );
    }

    static toggleTheme(){

        const dark =
        document.body.classList.contains(
            "dark"
        );

        const newTheme =
        dark ? "light" : "dark";

        document.body.className =
        newTheme;

        StorageManager.saveTheme(
            newTheme
        );
    }
}

document.addEventListener(
    "DOMContentLoaded",
    ()=>ThemeManager.init()
);