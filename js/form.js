/* Prayer and feedback form. Sends to the address in content/contact.js.
   With no address it says so plainly and never pretends to have sent anything. */
(function () {
  const { esc, tel } = DATA, F = SITE.form;
  const ready = () => /^https:\/\//.test(F.endpoint) || /^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(F.endpoint);
  let opened = 0;
  const fields = [
    { n: "name", l: "Name", t: "text", ac: "name", max: 80, req: true },
    { n: "location", l: "Location", t: "text", ac: "address-level2", max: 80 },
    { n: "phone", l: "Contact Number", t: "tel", ac: "tel", max: 24 },
    { n: "email", l: "Email Address", t: "email", ac: "email", max: 120 }
  ];
  const field = f => `<div class="f"><label for="f-${f.n}">${f.l} ${f.req ? '<span class="req">required</span>' : '<span class="opt">optional</span>'}</label><input id="f-${f.n}" name="${f.n}" type="${f.t}" autocomplete="${f.ac}" maxlength="${f.max}"${f.req ? " required" : ""} aria-describedby="e-${f.n}"><p class="err" id="e-${f.n}"></p></div>`;

  window.FORM = {
    html: () => `
      <div class="pray-t"><p class="lede">${esc(F.intro)}</p><p class="priv">${ICON.lock}<span>${esc(F.privacy)}</span></p></div>
      <form class="form" novalidate>
        ${ready() ? "" : `<p class="notice" role="status">This form is not open yet, so messages cannot be sent from here. Please call <a href="${tel(SITE.contact.youth.phone)}">${esc(SITE.contact.youth.phone)}</a> and we will gladly pray with you.</p>`}
        ${fields.map(field).join("")}
        <div class="f wide"><label for="f-message">Prayer Request or Feedback <span class="req">required</span></label><textarea id="f-message" name="message" rows="6" maxlength="3000" required aria-describedby="e-message"></textarea><p class="err" id="e-message"></p></div>
        <div class="hp" aria-hidden="true"><label>Leave this empty<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label></div>
        <div class="f wide send"><button class="btn berry" type="submit"${ready() ? "" : " disabled"}><span class="b-t">Send</span><span class="spin" aria-hidden="true"></span></button><p class="status" role="alert"></p></div>
      </form>`,
    mounted() { opened = Date.now(); }
  };

  const rules = {
    name: v => v ? "" : "Please enter your name.",
    email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "That email address does not look right. Example: name@example.com",
    phone: v => { const d = v.replace(/\D/g, ""); return !v || (/^[\d\s().+-]+$/.test(v) && d.length >= 7 && d.length <= 15) ? "" : "Please enter a phone number with 7 to 15 digits."; },
    message: v => v.length >= 3 ? "" : "Please write your prayer request or feedback."
  };
  function validate(form, only) {
    let first = null;
    Object.keys(rules).forEach(n => {
      if (only && n !== only) return;
      const el = form.elements[n], m = rules[n](el.value.trim());
      document.getElementById("e-" + n).textContent = m;
      el.setAttribute("aria-invalid", String(!!m));
      if (m && !first) first = el;
    });
    return first;
  }
  document.addEventListener("focusout", e => { const f = e.target.closest(".form"); if (f && rules[e.target.name] && e.target.value) validate(f, e.target.name); });
  document.addEventListener("input", e => { if (e.target.closest(".form") && e.target.getAttribute("aria-invalid") === "true") validate(e.target.form, e.target.name); });

  document.addEventListener("submit", async e => {
    const form = e.target.closest(".form"); if (!form) return;
    e.preventDefault();
    const status = form.querySelector(".status"), btn = form.querySelector("button");
    status.textContent = "";
    if (!ready() || btn.disabled) return;
    const bad = validate(form); if (bad) { bad.focus(); return; }
    if (form.elements.botcheck.checked || Date.now() - opened < 2500) { status.textContent = "Please wait a moment and press Send again."; return; }
    btn.disabled = true; form.classList.add("busy"); form.querySelector(".b-t").textContent = "Sending";
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
    try {
      const body = new FormData(form);
      body.append("subject", "Prayer or feedback: " + SITE.event.name);
      body.append("from_name", SITE.event.name + " website");
      if (F.accessKey) body.append("access_key", F.accessKey);
      const res = await fetch(F.endpoint, { method: "POST", body, headers: { Accept: "application/json" }, signal: stop.signal, referrerPolicy: "strict-origin" });
      const reply = await res.json().catch(() => ({}));
      if (!res.ok || reply.success === false) throw new Error(reply.message || "HTTP " + res.status);
      form.outerHTML = `<div class="done" tabindex="-1" role="status">${ICON.star}<h2>${esc(F.successTitle)}</h2><p>${esc(F.successText)}</p><a class="more" href="#/">Back to Home ${ICON.arrow}</a></div>`;
      document.querySelector(".done").focus();
    } catch (err) {
      status.textContent = "Your message was not sent. Please check your connection and press Send again. Nothing you typed has been lost.";
      btn.disabled = false; form.classList.remove("busy"); form.querySelector(".b-t").textContent = "Send";
    } finally { clearTimeout(timer); }
  });
})();