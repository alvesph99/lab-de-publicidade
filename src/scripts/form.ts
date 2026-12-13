import { validate, whats } from "../lead";
const form = document.querySelector("form")!;
const status = form.querySelector<HTMLElement>("[role=status]")!;
const submit = form.querySelector("button")!;
const fallback = form.querySelector<HTMLAnchorElement>(".fallback")!;
const offer = form.querySelector<HTMLInputElement>("[name=parceria]")!;
form.noValidate = true;
document
  .querySelectorAll<HTMLAnchorElement>('a[href="#contato"]')
  .forEach((link) => {
    link.onclick = () => {
      offer.value = link.dataset.offer || "";
    };
  });
function display(errors: Record<string, string>) {
  for (const el of form.querySelectorAll<HTMLElement>(
    "[aria-describedby],textarea",
  )) {
    const key = el.getAttribute("name")!;
    el.setAttribute("aria-invalid", String(!!errors[key]));
    document.getElementById(key + "-error")!.textContent = errors[key] || "";
  }
}
form.oninput = () => {
  if (form.querySelector("[aria-invalid=true]"))
    display(validate(new FormData(form)));
};
form.onsubmit = async (e) => {
  e.preventDefault();
  if (submit.disabled) return;
  const data = new FormData(form);
  const errors = validate(data);
  display(errors);
  if (Object.keys(errors).length) {
    form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    return;
  }
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (/^utm_(source|medium|campaign|content|term)$/.test(key))
      data.set(key, value.slice(0, 200));
  }
  data.set("referrer", document.referrer.split("?")[0].slice(0, 500));
  const message =
    "Olá, sou " +
    data.get("nome") +
    " da empresa " +
    data.get("empresa") +
    ". Quero agendar um diagnóstico sobre " +
    (offer.value || data.getAll("necessidade").join(", ")) +
    ".";
  fallback.href = whats + "?text=" + encodeURIComponent(message);
  submit.disabled = true;
  status.textContent = "Enviando seu pedido…";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok || !(await res.json()).ok) throw new Error();
    status.textContent =
      "Pedido recebido! Vamos entrar em contato para combinar o horário.";
    submit.hidden = true;
    fallback.textContent = "Continuar no WhatsApp ↗";
    document.dispatchEvent(new Event("lead_submit"));
  } catch {
    status.textContent =
      "Não foi possível confirmar o envio. Tente novamente ou fale com a Lab pelo WhatsApp.";
    fallback.textContent = "Agendar pelo WhatsApp ↗";
    submit.disabled = false;
  }
};
