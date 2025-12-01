/* ===========================================================
   PWA MODULE
   Registra o Service Worker e gerencia instalação
=========================================================== */

const PWA = (function () {

  // Registrar o SW
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js")
        .then(reg => console.log("[PWA] Service Worker registrado:", reg.scope))
        .catch(err => console.error("[PWA] Falha ao registrar:", err));
    });
  }

  // Evento de instalação (Add to Home Screen)
  let deferredPrompt;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;

    console.log("[PWA] PWA pode ser instalado.");

    // Você pode futuramente exibir um botão “Instalar app”
    // document.getElementById("installBtn").style.display = "block";
  });

  // API para instalar manualmente (caso queira adicionar botão)
  async function install() {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    console.log("[PWA] Instalação:", outcome);

    deferredPrompt = null;
  }

  return {
    install
  };

})();
