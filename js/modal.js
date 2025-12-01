/* ===========================================================
   MODAL MODULE
   Modal premium para adicionar tarefas
=========================================================== */

const Modal = (function () {

  const overlay = document.getElementById("modalOverlay");
  const modal = document.getElementById("modal");
  const floatingBtn = document.getElementById("floatingBtn");

  const modalInput = document.getElementById("modalInput");
  const modalPriority = document.getElementById("modalPriority");

  const modalCancel = document.getElementById("modalCancel");
  const modalAdd = document.getElementById("modalAdd");

  let isOpen = false;


  /* ===========================================================
     MOSTRAR MODAL
  ============================================================ */
  function open() {
    if (isOpen) return;
    isOpen = true;

    overlay.style.display = "flex";

    // suavidade
    requestAnimationFrame(() => {
      overlay.classList.add("visible");
      modal.classList.add("modal-show");
    });

    // focar input
    setTimeout(() => modalInput.focus(), 150);

    // bloquear scroll
    document.body.style.overflow = "hidden";
  }


  /* ===========================================================
     FECHAR MODAL
  ============================================================ */
  function close() {
    if (!isOpen) return;
    isOpen = false;

    overlay.classList.remove("visible");
    modal.classList.remove("modal-show");

    // reset
    setTimeout(() => {
      overlay.style.display = "none";
      modalInput.value = "";
      modalPriority.value = "media";
    }, 200);

    // desbloquear scroll
    document.body.style.overflow = "";
  }


  /* ===========================================================
     ADICIONAR TAREFA PELO MODAL
  ============================================================ */
  function addTaskFromModal() {
    const text = modalInput.value.trim();
    const priority = modalPriority.value;

    if (!text) {
      modalInput.focus();
      return;
    }

    Tasks.add(text, priority);
    close();
    UI.render();
  }


  /* ===========================================================
     EVENTOS
  ============================================================ */

  // botão flutuante abre modal
  floatingBtn.addEventListener("click", open);

  // botão cancelar
  modalCancel.addEventListener("click", close);

  // botão adicionar
  modalAdd.addEventListener("click", addTaskFromModal);

  // ENTER = adicionar
  modalInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTaskFromModal();
  });

  // ESC = fechar modal
  document.addEventListener("keydown", e => {
    if (isOpen && e.key === "Escape") close();
  });

  // clicar fora do modal fecha
  overlay.addEventListener("click", e => {
    if (e.target === overlay) close();
  });

  return {
    open,
    close
  };

})();
