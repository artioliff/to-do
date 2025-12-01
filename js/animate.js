/* ===========================================================
   ANIMATE MODULE
   Pequenas animações de entrada, saída e remoção
=========================================================== */

const Animate = (function () {

  const DEFAULT_DURATION = 200; // ms

  /**
   * Fade-in simples em um container
   * @param {HTMLElement} el
   * @param {number} duration
   */
  function fadeIn(el, duration = DEFAULT_DURATION) {
    if (!el) return;

    el.style.opacity = 0;
    el.style.transition = `opacity ${duration}ms ease-out`;

    // força reflow
    void el.offsetWidth;

    el.style.opacity = 1;

    setTimeout(() => {
      // limpa inline style se quiser
      el.style.transition = "";
    }, duration + 50);
  }

  /**
   * Slide + fade de entrada (para itens de lista)
   * @param {HTMLElement} el
   * @param {number} duration
   */
  function slideFadeIn(el, duration = DEFAULT_DURATION) {
    if (!el) return;

    el.style.opacity = 0;
    el.style.transform = "translateY(6px)";
    el.style.transition = `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`;

    // força reflow
    void el.offsetWidth;

    requestAnimationFrame(() => {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    });

    setTimeout(() => {
      el.style.transition = "";
      el.style.transform = "";
    }, duration + 50);
  }

  /**
   * Anima remoção (fade + slide) e depois chama callback
   * @param {HTMLElement} el
   * @param {Function} done
   * @param {number} duration
   */
  function remove(el, done, duration = DEFAULT_DURATION) {
    if (!el) {
      if (typeof done === "function") done();
      return;
    }

    el.style.transition = `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`;
    el.style.opacity = 1;
    el.style.transform = "translateX(0)";

    // força reflow
    void el.offsetWidth;

    requestAnimationFrame(() => {
      el.style.opacity = 0;
      el.style.transform = "translateX(8px)";
    });

    setTimeout(() => {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
      if (typeof done === "function") done();
    }, duration + 50);
  }

  // API pública
  return {
    fadeIn,
    slideFadeIn,
    remove
  };

})();