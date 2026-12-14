/* Stream link view: progress bar over the 3 second wait. */
(function () {
  "use strict";

  var info = window.__MS_PLAYER__;
  if (!info) return;

  document.documentElement.classList.add("mc-gate");

  var fillEl = document.getElementById("mc-bar-fill");

  function frame() {
    var elapsed = performance.now() - info.start;
    var left = Math.max(0, info.delay - elapsed);

    if (fillEl) {
      fillEl.style.width = Math.min(100, (elapsed / info.delay) * 100) + "%";
    }

    if (left <= 0) return;
    if (document.hidden) {
      window.setTimeout(frame, 250);
    } else {
      window.requestAnimationFrame(frame);
    }
  }

  frame();
})();
