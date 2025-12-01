/* ===========================================================
   FILTERS MODULE
   Lógica de filtragem das tarefas (sem tocar no DOM)
=========================================================== */

const Filters = (function () {

  /**
   * Aplica o filtro selecionado na lista de tarefas
   * @param {string} filter  "all" | "pending" | "done" | "high" | "today"
   */
  function apply(filter) {
    const all = Tasks.getOrderedByPriority(); // sempre ordenado por prioridade

    switch (filter) {

      case "pending":
        return all.filter(t => !t.done);

      case "done":
        return all.filter(t => t.done);

      case "high":
        return all.filter(t => t.priority === "alta");

      case "today": {
        const today = new Date().toDateString();
        return all.filter(t => new Date(t.createdAt).toDateString() === today);
      }

      case "all":
      default:
        return all;
    }
  }

  /**
   * Agrupa tarefas por período:
   * Hoje, Ontem, Esta Semana, Antigas
   */
  function groupByDate(tasks) {
    const now = new Date();
    const today = now.toDateString();
    const yesterday = new Date(now - 86400000).toDateString();

    const groups = {
      "Hoje": [],
      "Ontem": [],
      "Esta semana": [],
      "Antigas": []
    };

    tasks.forEach(task => {
      const date = new Date(task.createdAt).toDateString();

      if (date === today) {
        groups["Hoje"].push(task);
      } else if (date === yesterday) {
        groups["Ontem"].push(task);
      } else if ((now - new Date(task.createdAt)) / 86400000 <= 7) {
        groups["Esta semana"].push(task);
      } else {
        groups["Antigas"].push(task);
      }
    });

    return groups;
  }

  return {
    apply,
    groupByDate
  };

})();
