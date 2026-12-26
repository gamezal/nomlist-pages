// Форма быстрой связи, общая для sideeyeai.app и nomlist.app.
// Разметка: <form data-contact-form> с полями name, email, message, скрытым
// website и элементом [data-status]. Тексты берутся из data-атрибутов формы:
// data-sending, data-sent, data-failed, data-too-many. Сервер: contact-worker/.
(() => {
  const ENDPOINT = "https://contact-form.nomlist.workers.dev/";
  document.querySelectorAll("form[data-contact-form]").forEach((form) => {
    const status = form.querySelector("[data-status]");
    const button = form.querySelector("button[type=submit]");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      button.disabled = true;
      status.textContent = form.dataset.sending;
      let result = "failed";
      try {
        const f = new FormData(form);
        const r = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(["name", "email", "message", "website"].map((k) => [k, f.get(k) || ""]))),
          signal: AbortSignal.timeout(20000),
        });
        result = r.ok ? "sent" : r.status === 429 ? "tooMany" : "failed";
      } catch {}
      if (result === "sent") form.reset();
      status.textContent = form.dataset[result];
      button.disabled = false;
    });
  });
})();
