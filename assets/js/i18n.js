(function () {
  var KEY = "site-lang";

  function currentLang() {
    return document.documentElement.getAttribute("data-lang") === "zh" ? "zh" : "en";
  }

  function syncHeadings(lang) {
    document.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach(function (heading) {
      heading.querySelectorAll(".i18n-en, .i18n-zh").forEach(function (el) {
        if (el.children.length > 0) return;
        if (!el.dataset.full) el.dataset.full = el.textContent;
        var show = lang === "zh" ? el.classList.contains("i18n-zh") : el.classList.contains("i18n-en");
        el.textContent = show ? el.dataset.full : "";
      });
    });
  }

  function syncChrome(lang) {
    document.querySelectorAll(".lang-opt").forEach(function (button) {
      var on = button.getAttribute("data-set-lang") === lang;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll(".lang-toggle").forEach(function (group) {
      group.setAttribute("aria-label", lang === "zh" ? "语言" : "Language");
    });
    var bibsearch = document.getElementById("bibsearch");
    if (bibsearch) bibsearch.setAttribute("placeholder", lang === "zh" ? "输入以筛选" : "Type to filter");
    var titleEl = document.querySelector("title");
    var zhTitle = document.querySelector('meta[name="i18n-title-zh"]');
    if (titleEl && zhTitle) {
      if (!titleEl.dataset.en) titleEl.dataset.en = titleEl.textContent.trim();
      titleEl.textContent = lang === "zh" ? zhTitle.getAttribute("content") : titleEl.dataset.en;
    }
  }

  function apply(lang, persist) {
    var next = lang === "zh" ? "zh" : "en";
    if (next === "zh") {
      document.documentElement.setAttribute("data-lang", "zh");
      document.documentElement.lang = "zh-CN";
    } else {
      document.documentElement.removeAttribute("data-lang");
      document.documentElement.lang = "en";
    }
    if (persist) {
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
    }
    syncHeadings(next);
    syncChrome(next);
    if (window.tocbot && typeof window.tocbot.refresh === "function") {
      window.tocbot.refresh();
    }
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-set-lang]");
    if (!button) return;
    event.preventDefault();
    apply(button.getAttribute("data-set-lang"), true);
  });

  apply(currentLang(), false);
})();
