const id = import.meta.env.PUBLIC_GTM_ID;
const layer = ((window as Window & { dataLayer?: object[] }).dataLayer ??= []);
function track(event: string, source?: string) {
  layer.push({ event, source });
}
document.addEventListener("click", (e) => {
  const link = (e.target as Element).closest("a");
  if (link?.href.startsWith("https://wa.me/"))
    track("whatsapp_click", link.closest("section,footer")?.id || "footer");
  if (link?.hash === "#contato")
    track("cta_click", link.closest("section")?.id || "header");
});
document
  .querySelector("form")
  ?.addEventListener("input", () => track("form_start"), { once: true });
document.addEventListener("lead_submit", () => track("lead_submit"));
document.addEventListener("faq_open", (e) =>
  track("faq_open", (e as CustomEvent).detail),
);
if (id && /^GTM-[A-Z0-9]+$/.test(id)) {
  const panel = document.querySelector("aside")!;
  let active = false;
  function choose(consent: boolean) {
    localStorage.setItem("lab-marketing", String(consent));
    panel.hidden = true;
    if (!consent && active) {
      location.reload();
      return;
    }
    if (!consent || active) return;
    active = true;
    layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + id;
    document.head.append(script);
  }
  const pref = localStorage.getItem("lab-marketing");
  panel.hidden = pref !== null;
  if (pref === "true")
    setTimeout(() => {
      if (localStorage.getItem("lab-marketing") === "true") choose(true);
    }, 1800);
  document.querySelector("#yes")?.addEventListener("click", () => choose(true));
  document.querySelector("#no")?.addEventListener("click", () => choose(false));
  document.querySelector("#manage")?.addEventListener("click", () => {
    panel.hidden = false;
    panel.querySelector("button")?.focus();
  });
}
