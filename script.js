// ===========================================================
//  TEMA DINÂMICO
// ===========================================================

function setTheme(theme) {
  const link = document.getElementById("themeStylesheet");
  link.href = `styles-${theme}.css`;
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);


// ===========================================================
//  ELEMENTOS
// ===========================================================

const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const prioritySelect = document.getElementById("prioritySelect");

const groupsContainer = document.getElementById("todoGroups");

const filterButtons = document.querySelectorAll(".filter-btn");

// Dashboard
const statTotal = document.getElementById("statTotal");
const statPending = document.getElementById("statPending");
const statDone = document.getElementById("statDone");
const statRate = document.getElementById("statRate");

// Banco de dados local
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ===========================================================
//  EVENTOS
// ===========================================================

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

filterButtons.forEach(btn =>
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active")?.classList.remove("active");
    btn.classList.add("active");
    render();
  })
);


// ===========================================================
//  ADICIONAR TAREFA
// ===========================================================

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const task = {
    id: Date.now(),
    text: text,
    done: false,
    priority: prioritySelect.value || "media",
    createdAt: new Date().toISOString()
  };

  tasks.push(task);

  input.value = "";
  prioritySelect.value = "media";

  save();
  render();
}


// ===========================================================
//  RENDERIZAÇÃO PRINCIPAL
// ===========================================================

function render() {
  groupsContainer.innerHTML = "";

  // Ordenar por prioridade (Alta > Média > Baixa)
  const order = { alta: 0, media: 1, baixa: 2 };
  tasks.sort((a, b) => order[a.priority] - order[b.priority]);

  // Aplicar filtro
  const filter = document.querySelector(".filter-btn.active")?.dataset.filter;

  let filtered = tasks;

  if (filter === "pending") filtered = tasks.filter(t => !t.done);
  if (filter === "done") filtered = tasks.filter(t => t.done);
  if (filter === "high") filtered = tasks.filter(t => t.priority === "alta");
  if (filter === "today") {
    const today = new Date().toDateString();
    filtered = tasks.filter(t => new Date(t.createdAt).toDateString() === today);
  }

  // Agrupar por data
  const groups = {
    "Hoje": [],
    "Ontem": [],
    "Esta semana": [],
    "Antigas": []
  };

  const now = new Date();
  const today = now.toDateString();
  const yesterday = new Date(now - 86400000).toDateString();

  filtered.forEach(task => {
    const taskDate = new Date(task.createdAt);
    const dateStr = taskDate.toDateString();

    if (dateStr === today) groups["Hoje"].push(task);
    else if (dateStr === yesterday) groups["Ontem"].push(task);
    else if ((now - taskDate) / 86400000 <= 7) groups["Esta semana"].push(task);
    else groups["Antigas"].push(task);
  });

  // Renderizar grupos
  for (const groupName in groups) {
    const groupList = groups[groupName];
    if (groupList.length === 0) continue;

    const section = document.createElement("div");
    section.className = "group";

    section.innerHTML = `
      <h2 class="group-title">${groupName}</h2>
      <ul class="todo-list"></ul>
    `;

    const ul = section.querySelector("ul");

    groupList.forEach(task => {
      ul.appendChild(createTaskItem(task));
    });

    groupsContainer.appendChild(section);
  }

  updateDashboard();
}


// ===========================================================
//  CRIAR ITEM DE TAREFA
// ===========================================================

function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const labelPriority =
    task.priority === "alta" ? "Alta" :
    task.priority === "media" ? "Média" : "Baixa";

  li.innerHTML = `
    <div class="todo-main">
      <div class="todo-header">
        <span class="todo-text ${task.done ? "done" : ""}">${task.text}</span>
        <span class="priority-badge priority-${task.priority}">${labelPriority}</span>
      </div>
    </div>

    <button class="delete-btn">✖</button>
  `;

  // Marca como feito
  li.querySelector(".todo-text").onclick = () => {
    task.done = !task.done;
    save();
    render();
  };

  // Deletar
  li.querySelector(".delete-btn").onclick = () => {
    tasks = tasks.filter(t => t.id !== task.id);
    save();
    render();
  };

  return li;
}


// ===========================================================
//  DASHBOARD
// ===========================================================

function updateDashboard() {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pending = total - done;
  const rate = total === 0 ? 0 : Math.round((done / total) * 100);

  statTotal.textContent = total;
  statPending.textContent = pending;
  statDone.textContent = done;
  statRate.textContent = rate + "%";
}

// ===========================================================
//  SALVAR
// ===========================================================

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Inicializar
render();
