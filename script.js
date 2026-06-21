let isDarkMode = false;

const themeStatus = document.getElementById("themeStatus");
const themeBtn = document.getElementById("themeBtn");

function applyTheme() {

    themeStatus.textContent = isDarkMode
        ? "🌙 Dark Theme Enabled"
        : "☀️ Light Theme Enabled";

    themeBtn.textContent = isDarkMode
        ? "☀️ Switch to Light Mode"
        : "🌙 Switch to Dark Mode";

    if (isDarkMode) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }
}

themeBtn.addEventListener("click", function () {
    isDarkMode = !isDarkMode;
    applyTheme();
});

applyTheme();