/* ===========================================================
   APP MODULE
   Orquestrador principal do Artioli Tasks
=========================================================== */

(function () {

  /* ===========================================================
     1. CONFIGURAR TEMA AO INICIAR
  ============================================================ */

  const savedTheme = Storage.loadTheme() || "dark";
  setTheme(savedTheme);

  function setTheme(theme) {
    const link = document.getElementById("themeStylesheet");
    link.href = `css/styles-${theme}.css`;

    document.body.classList.remove("dark-mode", "light-mode", "creative-mode");

    if (theme === "dark") document.body.classList.add("dark-mode");
    if (theme === "light") document.body.classList.add("light-mode");
    if (theme === "creative") document.body.classList.add("creative-mode");

    Storage.saveTheme(theme);
  }

  // Botões de tema
  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.theme;
      setTheme(theme);
    });
  });


  /* ===========================================================
     2. INPUT NORMAL DE ADIÇÃO DE TAREFA
  ============================================================ */

  const input = document.getElementById("todoInput");
  const addBtn = document.getElementById("addBtn");
  const prioritySelect = document.getElementById("prioritySelect");

  function addFromInput() {
    const text = input.value.trim();
    const priority = prioritySelect.value;
    if (!text) return;

    Tasks.add(text, priority);
    input.value = "";
    prioritySelect.value = "media";
    UI.render();
  }

  addBtn.addEventListener("click", addFromInput);

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addFromInput();
  });


  /* ===========================================================
     3. MODO FOCO (oculta dashboard e filtros)
  ============================================================ */

  let focusMode = false;

  function toggleFocus() {
    focusMode = !focusMode;
    document.body.classList.toggle("focus-mode", focusMode);
  }

  // Você pode criar um botão depois se quiser:
  // document.getElementById("focusBtn").onclick = toggleFocus;


  /* ===========================================================
     4. INICIALIZAÇÃO
  ============================================================ */

  UI.render(); // renderiza toda a interface


  /* ===========================================================
     5. DEBUG HOTKEYS (opcionais)
     (Podemos remover depois)
  ============================================================ */

  document.addEventListener("keydown", (e) => {

    // F2 -> Modo foco
    if (e.key === "F2") toggleFocus();

    // F4 -> Forçar sincronização com outras abas
    if (e.key === "F4") Sync.forceSync();
  });

})();
