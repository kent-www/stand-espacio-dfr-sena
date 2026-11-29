// ===============================
// ESPACIOS DFR — INTRO
// ===============================
// La intro aparece la primera vez y vuelve a aparecer
// solamente cuando han pasado 3 minutos desde la última
// presentación, incluso si el usuario cerró la pestaña.

const COOLDOWN = 3 * 60 * 1000;
const STORAGE_KEY = "espaciosDFR_intro_lastShown";
const MAIN_PAGE = "index.html";
const INTRO_DURATION = 5100;

function goHome() {
  window.location.replace(MAIN_PAGE);
}

const lastShown = Number(localStorage.getItem(STORAGE_KEY) || 0);
const elapsed = Date.now() - lastShown;

if (lastShown && elapsed < COOLDOWN) {
  goHome();
} else {
  localStorage.setItem(STORAGE_KEY, String(Date.now()));

  // Deja terminar la animación antes de entrar a la página principal.
  window.setTimeout(goHome, INTRO_DURATION);
}

// Para volver a probar la animación manualmente:
// localStorage.removeItem("espaciosDFR_intro_lastShown")
