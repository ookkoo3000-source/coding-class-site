/* ===========================================================
   스터디코칭 ON 코딩 — 인터랙션
   =========================================================== */
(function () {
  "use strict";

  /* 헤더 스크롤 그림자 */
  var top = document.getElementById("top");
  var onScroll = function () {
    top.classList.toggle("is-scrolled", window.scrollY > 4);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 모바일 메뉴 */
  var ham = document.getElementById("ham");
  var mnav = document.getElementById("mnav");
  ham.addEventListener("click", function () {
    var open = ham.classList.toggle("is-open");
    mnav.classList.toggle("is-open", open);
    ham.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  });
  mnav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      ham.classList.remove("is-open");
      mnav.classList.remove("is-open");
    }
  });

  /* 커리큘럼 탭 */
  var tabs = document.getElementById("curTabs");
  if (tabs) {
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest(".tab");
      if (!btn) return;
      var key = btn.dataset.track;
      tabs.querySelectorAll(".tab").forEach(function (t) {
        t.classList.toggle("is-on", t === btn);
      });
      document.querySelectorAll(".track").forEach(function (tr) {
        tr.classList.toggle("is-on", tr.dataset.track === key);
      });
    });
  }
})();
