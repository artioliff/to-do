/* ===========================================================
   STORAGE MODULE
   Responsável por salvar e carregar dados localmente
=========================================================== */

const Storage = {

  // ----- Salvar lista de tarefas -----
  saveTasks(tasks) {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (err) {
      console.error("Erro ao salvar tasks:", err);
    }
  },

  // ----- Carregar lista de tarefas -----
  loadTasks() {
    try {
      return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (err) {
      console.error("Erro ao carregar tasks:", err);
      return [];
    }
  },

  // ----- Tema salvo -----
  saveTheme(theme) {
    localStorage.setItem("theme", theme);
  },

  loadTheme() {
    return localStorage.getItem("theme") || "dark";
  },

  // ----- Limpeza (opcional) -----
  clearAll() {
    localStorage.removeItem("tasks");
  }
};
