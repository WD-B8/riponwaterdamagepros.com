(function () {
  var nav = document.getElementById("sitenav");
  if (!nav) { return; }
  var toggle = nav.querySelector(".navtoggle");
  var items = nav.querySelectorAll(".navlinks > li");
  function closeAll() {
    for (var i = 0; i < items.length; i++) {
      items[i].classList.remove("open");
      var b = items[i].querySelector("button.navitem");
      if (b) { b.setAttribute("aria-expanded", "false"); }
    }
  }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (!open) { closeAll(); }
  });
  for (var i = 0; i < items.length; i++) {
    (function (li) {
      var b = li.querySelector("button.navitem");
      if (!b) { return; }
      b.addEventListener("click", function () {
        var was = li.classList.contains("open");
        closeAll();
        if (!was) { li.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
      });
    })(items[i]);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeAll(); nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });
  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target)) { closeAll(); }
  });
})();
