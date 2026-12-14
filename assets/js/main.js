/* Shifa — progressive enhancement only. */
(function () {
  "use strict";
  var toggle = document.getElementById("nav-toggle");
  var body = document.body;
  function closeNav() {
    body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#primary-nav a"), function (l) {
    l.addEventListener("click", closeNav);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });
})();
