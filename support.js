/* ──────────────────────────────────────────────────────────────
   support.js  —  minimal standalone runtime for Claude Design
   "DC" pages (the <script type="text/x-dc"> components).

   In Claude Design these pages run inside a hosted runtime that
   isn't included in the per-page HTML download. This file replaces
   the part of that runtime the pages actually need:

     1. a DCLogic base class to extend, and
     2. a bootstrap that finds each <script type="text/x-dc">,
        evaluates it (which defines a `Component` class),
        instantiates it and calls componentDidMount().

   Plain <script> blocks (e.g. the home page scroll animation)
   run natively and are untouched by this file.
   ────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  // Base class the page components extend.
  class DCLogic {
    constructor() { this.state = this.state || {}; }
    // No-op helpers in case a component expects them.
    setState(patch) { Object.assign(this.state, patch || {}); }
  }
  window.DCLogic = DCLogic;

  function mountComponent(scriptEl) {
    var code = scriptEl.textContent;
    try {
      // The component body references DCLogic and defines `Component`.
      var factory = new Function("DCLogic", code + "\n;return (typeof Component!=='undefined')?Component:null;");
      var ComponentClass = factory(DCLogic);
      if (!ComponentClass) return;
      var instance = new ComponentClass();
      if (typeof instance.componentDidMount === "function") {
        instance.componentDidMount();
      }
    } catch (err) {
      console.error("[support.js] Failed to mount x-dc component:", err);
    }
  }

  function boot() {
    var scripts = document.querySelectorAll('script[type="text/x-dc"]');
    for (var i = 0; i < scripts.length; i++) mountComponent(scripts[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
