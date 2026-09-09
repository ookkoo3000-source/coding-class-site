/* ===========================================================
   무료체험 상담 신청 폼 → FormSubmit (스터디코칭 ON 코딩)
   -----------------------------------------------------------
   수신함: ookkoo12@naver.com  (다른 사이트와 동일 릴레이)
   새 도메인에서 최초 1회는 FormSubmit 인증 메일 클릭이 필요할 수 있음.
   =========================================================== */

const FORM_ENDPOINT = "https://formsubmit.co/ajax/ookkoo12@naver.com";

function _val(id) {
  const el = document.getElementById(id);
  return el ? String(el.value).trim() : "";
}
function _radio(name) {
  const el = document.querySelector('input[name="' + name + '"]:checked');
  return el ? el.value : "";
}

(function () {
  const form = document.getElementById("applyForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const focusErr = (id, msg) => {
      alert(msg);
      const el = document.getElementById(id);
      if (el) el.focus();
    };

    if (!_val("f_parent")) return focusErr("f_parent", "학부모 성함을 입력해 주세요.");
    const phone = _val("f_phone").replace(/[^0-9]/g, "");
    if (phone.length < 10) return focusErr("f_phone", "연락처를 정확히 입력해 주세요.");
    if (!_val("f_grade")) return focusErr("f_grade", "학년을 선택해 주세요.");
    if (!document.getElementById("f_agree").checked) {
      alert("개인정보 수집·이용에 동의해 주세요.");
      return;
    }

    const payload = {
      _subject: `[코딩] 무료체험 신청 · ${_val("f_parent")} (${_val("f_grade")})`,
      _template: "table",
      _captcha: "false",
      학부모성함: _val("f_parent"),
      연락처: _val("f_phone"),
      학습자: _val("f_student"),
      학년: _val("f_grade"),
      관심트랙: _radio("track"),
      코딩경험: _radio("exp"),
      희망시간대: _val("f_time"),
      남길말: _val("f_memo"),
      접수페이지: location.pathname,
      접수시각: new Date().toLocaleString("ko-KR"),
    };

    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = "접수 중…";

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("bad status " + res.status);
      document.getElementById("applyOk").hidden = false;
      document.getElementById("applyOk").scrollIntoView({ behavior: "smooth", block: "center" });
      btn.textContent = "접수 완료 ✓";
      form.querySelectorAll("input, select, textarea").forEach((el) => {
        if (el.type === "checkbox" || el.type === "radio") return;
        if (el.tagName !== "BUTTON") el.value = "";
      });
      document.getElementById("f_agree").checked = false;
    } catch (err) {
      console.warn("[코딩] 폼 전송 실패:", err);
      alert("전송에 실패했습니다. 잠시 후 다시 시도하시거나 010-3131-5305 로 연락 주세요.");
      btn.disabled = false;
      btn.textContent = orig;
    }
  });
})();
