/* hero-extra.js: jabatan di hero berganti pelan-pelan.
   Jabatan pertama sudah tertulis di HTML (aman untuk Google dan pembaca layar).
   Tidak berganti kalau perangkat memakai mode "kurangi gerakan". */
(function () {
  "use strict";
  var box = document.querySelector(".role-rotator");
  if (!box) return;
  var word = box.querySelector(".role-word");
  var roles;
  try { roles = JSON.parse(box.getAttribute("data-roles")); } catch (e) { return; }
  if (!word || !roles || roles.length < 2) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var i = 0, timer = null;
  function swap() {
    i = (i + 1) % roles.length;
    word.classList.add("is-out");
    setTimeout(function () {
      word.textContent = roles[i];
      word.classList.remove("is-out");
      word.classList.add("is-pre");
      void word.offsetWidth; // paksa render ulang supaya animasi masuk jalan
      word.classList.remove("is-pre");
    }, 380);
  }
  function start() { if (!timer) timer = setInterval(swap, 2600); }
  function stop() { clearInterval(timer); timer = null; }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });
  start();
})();
