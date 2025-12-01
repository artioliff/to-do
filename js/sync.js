/* ===========================================================
   SYNC MODULE
   Sincronização entre abas usando BroadcastChannel
=========================================================== */

const Sync = (function () {

  const CHANNEL_NAME = "artioli-tasks-sync";
  let bc = null;
  let isSyncing = false; // evita loop de sincronização

  // Verifica suporte
  if ("BroadcastChannel" in window) {
    bc = new BroadcastChannel(CHANNEL_NAME);
  } else {
    console.warn("BroadcastChannel não suportado neste navegador. Sync desativado.");
  }

  /* ===========================================================
     BROADCAST HELPERS
  ============================================================ */

  function broadcastTasks() {
    if (!bc) return;
    const tasks = Storage.loadTasks();
    bc.postMessage({
      type: "tasks-updated",
      payload: tasks
    });
  }

  /* ===========================================================
     MONKEY PATCH STORAGE.SAVETASKS
     Toda vez que salvarmos tasks, avisamos as outras abas
  ============================================================ */

  if (bc && Storage && typeof Storage.saveTasks === "function") {
    const originalSaveTasks = Storage.saveTasks.bind(Storage);

    Storage.saveTasks = function (tasks) {
      // salva normalmente
      originalSaveTasks(tasks);

      // se for sincronização recebida, não rebroadcast
      if (!isSyncing) {
        broadcastTasks();
      }
    };
  }

  /* ===========================================================
     RECEBER ATUALIZAÇÕES DE OUTRAS ABAS
  ============================================================ */

  if (bc) {
    bc.onmessage = (event) => {
      const { type, payload } = event.data || {};

      switch (type) {
        case "tasks-updated":
          if (!Array.isArray(payload)) return;

          // evita loop: ao receber, não mandar de volta
          isSyncing = true;
          Tasks.replaceAll(payload);
          isSyncing = false;

          UI.render();
          break;

        default:
          break;
      }
    };
  }

  // API pública (caso queira forçar sync manualmente futuramente)
  function forceSync() {
    broadcastTasks();
  }

  return {
    forceSync
  };

})();
