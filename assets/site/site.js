(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "dark" : "light";

  document.addEventListener("click", function (event) {
    if (event.target.closest("button.theme")) {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    }
    var chip = event.target.closest(".chip");
    if (!chip) return;
    var topic = chip.dataset.topic;
    document.querySelectorAll(".chip").forEach(function (c) {
      c.setAttribute("aria-pressed", String(c === chip));
    });
    document.querySelectorAll(".pub").forEach(function (p) {
      p.hidden = topic !== "all" && p.dataset.topic.split(" ").indexOf(topic) < 0;
    });
    document.querySelectorAll(".year-group").forEach(function (g) {
      g.hidden = !g.querySelector(".pub:not([hidden])");
    });
  });
})();
