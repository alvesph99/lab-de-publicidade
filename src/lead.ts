export const needs = [
  "Estratégia",
  "Marca/Design",
  "Site",
  "Mídia paga",
  "Social media",
  "Ainda não sei",
];
export const budgets = [
  "Até R$ 5 mil",
  "R$ 5–15 mil",
  "R$ 15–40 mil",
  "Acima de R$ 40 mil",
  "Prefiro conversar",
];
export const whats = "https://wa.me/5511940509692";
export const fields = [
  ["nome", "Nome", "text", "name"],
  ["email", "E-mail", "email", "email"],
  ["telefone", "WhatsApp", "tel", "tel"],
  ["empresa", "Empresa e site/Instagram", "text", "organization"],
];
export function validate(form: FormData) {
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const errors: Record<string, string> = {};
  for (const [name] of fields) {
    const value = read(name);
    if (value.length < 2 || value.length > 180)
      errors[name] = "Preencha este campo com 2 a 180 caracteres.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(read("email")))
    errors.email = "Informe um e-mail válido.";
  if (!/^(?:55)?[1-9]\d{9,10}$/.test(read("telefone").replace(/[\s()+-]/g, "")))
    errors.telefone = "Informe o WhatsApp com DDD.";
  if (
    !form.getAll("necessidade").length ||
    form.getAll("necessidade").some((t) => !needs.includes(String(t)))
  )
    errors.necessidade = "Selecione pelo menos uma opção.";
  if (!budgets.includes(read("investimento")))
    errors.investimento = "Selecione uma faixa de investimento.";
  if (read("desafio").length > 2000)
    errors.desafio = "Use até 2.000 caracteres.";
  return errors;
}
