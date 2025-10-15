"use strict"

const themeToggle = document.querySelector("#themeToggle");
const body = document.documentElement;

/* get current theme from window and save it as user preference */
const currrentTheme = localStorage.getItem('theme');
if (currrentTheme === "darkMode") {
body.classList.add("darkMode")
}

/* toggle dark mode */
themeToggle.addEventListener("click", () => {
    body.classList.toggle("darkMode");
    if (body.classList.contains('darkMode')) {
        localStorage.setItem("theme", "darkMode")
    } else { 
        localStorage.removeItem("theme")
    }
})