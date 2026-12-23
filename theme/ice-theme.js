(function () {
  "use strict";
  function ready(callback) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", callback);
    else callback();
  }
  ready(function () {
    var game = document.getElementById("game-area");
    if (game && !game.querySelector(".ice-world-badge")) {
      var badge = document.createElement("div");
      badge.className = "ice-world-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML = '<svg viewBox="0 0 32 32"><g fill="none" stroke="#c9f5ff" stroke-width="1.5" stroke-linecap="round"><path d="M16 2v28M4 9l24 14M4 23 28 9M16 2l-3 4m3-4 3 4M16 30l-3-4m3 4 3-4M4 9l5 1M4 9l1 5M28 23l-5-1m5 1-1-5M4 23l1-5m-1 5 5-1M28 9l-1 5m1-5-5 1"/></g></svg><span><strong>冰雪世界</strong><small>ICE CODE</small></span>';
      game.appendChild(badge);
    }
    if (!document.querySelector(".ice-snow-overlay")) {
      var snow = document.createElement("div");
      snow.className = "ice-snow-overlay";
      snow.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 22; i++) {
        var flake = document.createElement("i");
        flake.style.setProperty("--left", ((i * 43) % 100) + "%");
        flake.style.setProperty("--size", (2 + (i % 3)) + "px");
        flake.style.setProperty("--drift", (-35 + (i % 8) * 10) + "px");
        flake.style.setProperty("--duration", (11 + (i % 8)) + "s");
        flake.style.setProperty("--delay", (-i * 0.83) + "s");
        snow.appendChild(flake);
      }
      document.body.appendChild(snow);
    }

    // A visible, reliable alternative to the small canvas language dropdown.
    var selectedLanguage = "python";
    try { selectedLanguage = localStorage.language === "c_cpp" ? "c_cpp" : "python"; } catch (_) {}
    var languageSwitch = document.createElement("div");
    languageSwitch.className = "ice-language-switch";
    languageSwitch.setAttribute("role", "group");
    languageSwitch.setAttribute("aria-label", "编程语言");
    languageSwitch.innerHTML = '<span>编程语言</span>' +
      '<button type="button" data-language="python" aria-label="切换为 Python">Python</button>' +
      '<button type="button" data-language="c_cpp" aria-label="切换为 C++">C++</button>';
    function paintLanguage() {
      Array.prototype.forEach.call(languageSwitch.querySelectorAll("button"), function (button) {
        var active = button.getAttribute("data-language") === selectedLanguage;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
    languageSwitch.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-language]");
      if (!button) return;
      var nextLanguage = button.getAttribute("data-language");
      if (nextLanguage === selectedLanguage) return;
      try {
        if (window.editor && window.aha_exec) aha_exec("set_default_code");
        localStorage.language = nextLanguage;
      } catch (_) {}
      selectedLanguage = nextLanguage;
      paintLanguage();
      window.location.reload();
    });
    paintLanguage();
    document.body.appendChild(languageSwitch);

    // Keep the original victory panel, then advance automatically after a
    // short readable countdown. Players can still stay or return to the map.
    var ICE_VERSION = "ice-20261223-3";
    var currentLevel = parseInt(String(window.aha_lv_id || "").substring(10), 10) || 1;
    var autoPanel = null;
    var autoTimer = null;
    var autoCancelled = false;
    function removeAutoPanel() {
      if (autoTimer) window.clearTimeout(autoTimer);
      autoTimer = null;
      if (autoPanel) autoPanel.remove();
      autoPanel = null;
    }
    function goNext() {
      removeAutoPanel();
      window.location.href = currentLevel >= 12
        ? "index.html?v=" + ICE_VERSION
        : "lv-" + (currentLevel + 1) + ".html?v=" + ICE_VERSION;
    }
    function showAutoPanel() {
      if (autoCancelled || autoPanel || currentLevel < 1 || currentLevel > 12) return;
      var remaining = 3;
      autoPanel = document.createElement("div");
      autoPanel.className = "ice-auto-next";
      autoPanel.setAttribute("role", "status");
      autoPanel.innerHTML = '<strong></strong><div class="ice-auto-next-actions">' +
        '<button type="button" class="primary" data-action="next"></button>' +
        '<button type="button" data-action="stay">停留本关</button>' +
        '<button type="button" data-action="map">返回选关</button></div>';
      var title = autoPanel.querySelector("strong");
      var nextButton = autoPanel.querySelector('[data-action="next"]');
      nextButton.textContent = currentLevel >= 12 ? "返回选关" : "立即进入下一关";
      title.textContent = currentLevel >= 12 ? "十二关全部完成，3 秒后返回选关" : "通关成功，3 秒后自动进入第 " + (currentLevel + 1) + " 关";
      autoPanel.addEventListener("click", function (event) {
        var action = event.target.getAttribute("data-action");
        if (action === "next") goNext();
        else if (action === "map") { removeAutoPanel(); window.location.href = "index.html?v=" + ICE_VERSION; }
        else if (action === "stay") { autoCancelled = true; removeAutoPanel(); }
      });
      document.body.appendChild(autoPanel);
      function tick() {
        if (!autoPanel) return;
        remaining -= 1;
        if (remaining <= 0) { goNext(); return; }
        title.textContent = currentLevel >= 12 ? "十二关全部完成，" + remaining + " 秒后返回选关" : "通关成功，" + remaining + " 秒后自动进入第 " + (currentLevel + 1) + " 关";
        autoTimer = window.setTimeout(tick, 1000);
      }
      autoTimer = window.setTimeout(tick, 1000);
    }
    var victoryPoll = window.setInterval(function () {
      try {
        var scene = window.d && window.d.l && window.d.l.H;
        var modal = scene && window.R && R.n && scene.q(R.n.Pe);
        if (modal && modal.vf === "victory") showAutoPanel();
        else if (autoPanel) removeAutoPanel();
      } catch (_) {}
    }, 400);

    // Level 12 can open an item before its story data exists. Ignore only
    // that stale dialogue click, matching the original LAN compatibility fix.
    var tries = 0;
    var dialogueWait = window.setInterval(function () {
      tries += 1;
      try {
        var scene = window.d && window.d.l && window.d.l.H;
        var config = window.R;
        var dialogue = scene && config && config.n && scene.q(config.n.wc);
        if (dialogue && typeof dialogue.next === "function") {
          if (!dialogue.next.__iceSafeDialogue) {
            var originalNext = dialogue.next;
            dialogue.next = function () {
              if (!this.Ix || !this.ry) return;
              return originalNext.apply(this, arguments);
            };
            dialogue.next.__iceSafeDialogue = true;
          }
          window.clearInterval(dialogueWait);
        }
      } catch (_) {}
      if (tries >= 1200) window.clearInterval(dialogueWait);
    }, 50);
  });
}());
