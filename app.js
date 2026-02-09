// Captura de pantallas
const screenHome = document.getElementById("screenHome");
const screenProfile = document.getElementById("screenProfile");
const screenSettings = document.getElementById("screenSettings");
const appTitle = document.getElementById("appTitle");

// Botones
const btnGoProfile = document.getElementById("btnGoProfile");
const btnGoSettings = document.getElementById("btnGoSettings");
const btnBackFromProfile = document.getElementById("btnBackFromProfile");
const btnBackFromSettings = document.getElementById("btnBackFromSettings");

// Función general para navegar
function showScreen(screen, title){
    screenHome.classList.remove("active");
    screenProfile.classList.remove("active");
    screenSettings.classList.remove("active");

    screen.classList.add("active");
    appTitle.textContent = title;
}

// Eventos
btnGoProfile.addEventListener("click", () => {
    showScreen(screenProfile, "Perfil");
});

btnGoSettings.addEventListener("click", () => {
    showScreen(screenSettings, "Configuración");
});

btnBackFromProfile.addEventListener("click", () => {
    showScreen(screenHome, "Inicio");
});

btnBackFromSettings.addEventListener("click", () => {
    showScreen(screenHome, "Inicio");
});
