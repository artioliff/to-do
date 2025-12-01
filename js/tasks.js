/* ===========================================================
   TASKS MODULE
   Responsável por gerenciar as tarefas em memória
   (CRUD + estatísticas + integração com Storage)
=========================================================== */

const Tasks = (function () {
  // ----- Estado interno -----
  let tasks = Storage.loadTasks(); // [{ id, text, done, priority, createdAt }]

  // Garante campos padrão (caso já exista dado antigo no localStorage)
  tasks = tasks.map(t => ({
    id: t.id ?? Date.now(),
    text: t.text ?? "",
    done: !!t.done,
    priority: t.priority || "media",
    createdAt: t.createdAt || new Date().toISOString()
  }));

  // Salva sempre que o estado muda
  function persist() {
    Storage.saveTasks(tasks);
  }

  // ----- Funções utilitárias -----

  function createTaskObject(text, priority = "media") {
    return {
      id: Date.now(),
      text: text.trim(),
      done: false,
      priority,
      createdAt: new Date().toISOString()
    };
  }

  // ----- API pública -----

  /**
   * Retorna uma cópia das tarefas atuais
   */
  function getAll() {
    return [...tasks];
  }

  /**
   * Adiciona uma nova tarefa
   * @param {string} text - descrição da tarefa
   * @param {string} priority - "alta" | "media" | "baixa"
   */
  function add(text, priority = "media") {
    const trimmed = (text || "").trim();
    if (!trimmed) return null;

    const task = createTaskObject(trimmed, priority);
    tasks.push(task);
    persist();
    return task;
  }

  /**
   * Marca tarefa como done / undone
   * @param {number} id
   */
  function toggleDone(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    task.done = !task.done;
    persist();
    return task;
  }

  /**
   * Atualiza o texto de uma tarefa
   * @param {number} id
   * @param {string} newText
   */
  function updateText(id, newText) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const trimmed = (newText || "").trim();
    if (!trimmed) return task;

    task.text = trimmed;
    persist();
    return task;
  }

  /**
   * Atualiza a prioridade de uma tarefa
   * @param {number} id
   * @param {string} newPriority - "alta" | "media" | "baixa"
   */
  function updatePriority(id, newPriority) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    task.priority = newPriority || "media";
    persist();
    return task;
  }

  /**
   * Remove uma tarefa
   * @param {number} id
   */
  function remove(id) {
    const before = tasks.length;
    tasks = tasks.filter(t => t.id !== id);
    if (tasks.length !== before) {
      persist();
      return true;
    }
    return false;
  }

  /**
   * Remove todas as tarefas concluídas
   */
  function clearDone() {
    tasks = tasks.filter(t => !t.done);
    persist();
  }

  /**
   * Retorna estatísticas básicas
   * { total, done, pending, rate }
   */
  function getStats() {
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;
    const pending = total - done;
    const rate = total === 0 ? 0 : Math.round((done / total) * 100);

    return { total, done, pending, rate };
  }

  /**
   * Ordena e retorna uma cópia das tasks por prioridade
   * (Alta -> Média -> Baixa) e data de criação (mais recente primeiro)
   */
  function getOrderedByPriority() {
    const order = { alta: 0, media: 1, baixa: 2 };

    return [...tasks].sort((a, b) => {
      const pa = order[a.priority] ?? 1;
      const pb = order[b.priority] ?? 1;
      if (pa !== pb) return pa - pb;

      // se prioridade igual, ordena por data (mais recente primeiro)
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }

  /**
   * Substitui tudo (usado para sincronização entre abas, import, etc.)
   */
  function replaceAll(newTasks) {
    tasks = (newTasks || []).map(t => ({
      id: t.id ?? Date.now(),
      text: t.text ?? "",
      done: !!t.done,
      priority: t.priority || "media",
      createdAt: t.createdAt || new Date().toISOString()
    }));
    persist();
  }

  // Expor API pública
  return {
    getAll,
    getOrderedByPriority,
    add,
    toggleDone,
    updateText,
    updatePriority,
    remove,
    clearDone,
    getStats,
    replaceAll
  };
})();