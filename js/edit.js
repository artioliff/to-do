/* ===========================================================
   EDIT MODULE
   Edição inline estilo Notion
=========================================================== */

const Edit = (function () {

  /**
   * Inicia o modo de edição para uma tarefa
   * @param {HTMLElement} li  <li>.todo-item
   * @param {Object} task     objeto da task
   */
  function startEditing(li, task) {
    const textEl = li.querySelector(".todo-text");
    if (!textEl) return;

    const oldValue = task.text;

    // Impede abrir duas edições ao mesmo tempo
    if (li.classList.contains("editing")) return;
    li.classList.add("editing");

    // Criar input
    const input = document.createElement("input");
    input.type = "text";
    input.value = oldValue;
    input.className = "edit-input";

    // Copiar estilo base
    input.style.width = "100%";
    input.style.fontSize = getComputedStyle(textEl).fontSize;
    input.style.padding = "4px";
    input.style.borderRadius = "6px";
    input.style.border = "1px solid #aaa";

    // Substituir o texto pelo input
    textEl.replaceWith(input);
    input.focus();
    input.select();

    // ------ EVENTOS ------

    // ENTER = salvar
    input.addEventListener("keypress", e => {
      if (e.key === "Enter") {
        finish(input, li, task);
      }
    });

    // ESC = cancelar
    input.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        cancel(input, li, task, oldValue);
      }
    });

    // BLUR = salvar
    input.addEventListener("blur", () => {
      finish(input, li, task);
    });
  }


  /* ===========================================================
     SALVAR ALTERAÇÃO
  ============================================================ */
  function finish(input, li, task) {
    const newText = input.value.trim();
    if (newText === "") {
      // Não deixa uma task sem texto
      input.focus();
      return;
    }

    Tasks.updateText(task.id, newText);
    exitEditMode(input, li, newText, task.done);
  }


  /* ===========================================================
     CANCELAR ALTERAÇÃO
  ============================================================ */
  function cancel(input, li, task, oldValue) {
    exitEditMode(input, li, oldValue, task.done);
  }


  /* ===========================================================
     SAIR DO MODO DE EDIÇÃO
  ============================================================ */
  function exitEditMode(input, li, finalText, done) {
    li.classList.remove("editing");

    const span = document.createElement("span");
    span.className = "todo-text " + (done ? "done" : "");
    span.textContent = finalText;

    // eventos novamente
    span.onclick = () => {
      Tasks.toggleDone(task.id);
      UI.render();
    };

    span.ondblclick = () => {
      Edit.startEditing(li, task);
    };

    input.replaceWith(span);

    UI.render();
  }


  /* ===========================================================
     API Pública
  ============================================================ */
  return {
    startEditing
  };

})();
