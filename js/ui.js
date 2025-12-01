/* ===========================================================
   UI MODULE
   Responsável pela renderização e atualização visual
=========================================================== */

const UI = (function () {

  const groupsContainer = document.getElementById("todoGroups");

  // Dashboard
  const statTotal = document.getElementById("statTotal");
  const statPending = document.getElementById("statPending");
  const statDone = document.getElementById("statDone");
  const statRate = document.getElementById("statRate");

  const filterButtons = document.querySelectorAll(".filter-btn");


  /* ===========================================================
     ATUALIZAR INTERFACE COMPLETA
  ============================================================ */
  function render() {
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";

    // 1. obter tarefas filtradas
    const filtered = Filters.apply(activeFilter);

    // 2. agrupar por datas
    const grouped = Filters.groupByDate(filtered);

    // 3. limpar interface
    groupsContainer.innerHTML = "";

    // 4. renderizar grupos
    for (const groupName in grouped) {
      const list = grouped[groupName];
      if (list.length === 0) continue;

      renderGroup(groupName, list);
    }

    // 5. atualizar dashboard
    updateDashboard();

    // 6. animação de fade-in geral
    Animate.fadeIn(groupsContainer, 120);
  }


  /* ===========================================================
     RENDERIZAR UM GRUPO COMPLETO
  ============================================================ */
  function renderGroup(name, tasks) {
    const groupEl = document.createElement("div");
    groupEl.className = "group";

    groupEl.innerHTML = `
      <h2 class="group-title">${name}</h2>
      <ul class="todo-list"></ul>
    `;

    const ul = groupEl.querySelector("ul");

    tasks.forEach(task => {
      const li = createTaskItem(task);
      ul.appendChild(li);
    });

    groupsContainer.appendChild(groupEl);
  }


  /* ===========================================================
     CRIAR ITEM DE TAREFA
  ============================================================ */
  function createTaskItem(task) {
    const li = document.createElement("li");
    li.className = "todo-item";

    const labelPriority =
      task.priority === "alta" ? "Alta" :
      task.priority === "media" ? "Média" : "Baixa";

    li.innerHTML = `
      <div class="todo-main">
        <div class="todo-header">
          <span class="todo-text ${task.done ? "done" : ""}">
            ${task.text}
          </span>

          <span class="priority-badge priority-${task.priority}">
            ${labelPriority}
          </span>
        </div>
      </div>

      <button class="delete-btn">✖</button>
    `;

    // Toggle done
    li.querySelector(".todo-text").onclick = () => {
      Tasks.toggleDone(task.id);
      UI.render();
    };

    // Editar inline (clique duplo)
    li.querySelector(".todo-text").ondblclick = () => {
      Edit.startEditing(li, task);
    };

    // Remover
    li.querySelector(".delete-btn").onclick = () => {
      Animate.remove(li, () => {
        Tasks.remove(task.id);
        UI.render();
      });
    };

    // Entrada com animação
    Animate.slideFadeIn(li);

    return li;
  }


  /* ===========================================================
     DASHBOARD
  ============================================================ */
  function updateDashboard() {
    const stats = Tasks.getStats();

    statTotal.textContent = stats.total;
    statPending.textContent = stats.pending;
    statDone.textContent = stats.done;
    statRate.textContent = stats.rate + "%";
  }


  /* ===========================================================
     TROCAR FILTRO ATIVO
  ============================================================ */
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active")?.classList.remove("active");
      btn.classList.add("active");
      UI.render();
    });
  });


  /* ===========================================================
     API Pública
  ============================================================ */
  return {
    render,
    updateDashboard
  };

})();
