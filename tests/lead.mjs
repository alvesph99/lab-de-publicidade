import test from "node:test";
import assert from "node:assert/strict";
import { validate, budgets, needs } from "../src/lead.ts";
function form() {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    nome: "Teste",
    empresa: "Exemplo",
    telefone: "(11) 99999-0000",
    email: "teste@example.org",
    investimento: budgets[0],
    necessidade: needs[1],
  }))
    data.set(key, value);
  return data;
}
test("aceita múltiplas necessidades e DDD", () => {
  const data = form();
  data.append("necessidade", needs[0]);
  assert.deepEqual(validate(data), {});
});
test("rejeita campos e opções inválidos", () => {
  const data = form();
  for (const key of data.keys()) data.set(key, "?");
  assert.equal(Object.keys(validate(data)).length, 6);
});
test("rejeita texto longo e campos vazios", () => {
  const data = new FormData();
  data.set("desafio", "a".repeat(2001));
  assert.equal(Object.keys(validate(data)).length, 7);
});

import { POST } from "../src/pages/api/lead.ts";
function send(data) {
  return POST({
    request: new Request("http://localhost/api/lead", {
      method: "POST",
      body: data,
    }),
  });
}
test("bloqueia spam e impede falso sucesso sem webhook", async () => {
  delete process.env.LEAD_WEBHOOK_URL;
  const data = form();
  assert.equal((await send(data)).status, 503);
  data.set("website", "spam");
  assert.equal((await send(data)).status, 400);
  assert.equal((await send(new FormData())).status, 400);
});
test("envia campos permitidos, trata falha do destino", async (t) => {
  process.env.LEAD_WEBHOOK_URL = "https://example.invalid/";
  const mock = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 204 }),
  );
  const data = form();
  data.set("utm_campaign", "qa");
  data.set("extra", "ignorar");
  assert.equal((await send(data)).status, 200);
  const body = JSON.parse(mock.mock.calls[0].arguments[1].body);
  assert.equal(body.utm_campaign, "qa");
  assert.equal(body.extra, undefined);
  mock.mock.mockImplementation(async () => new Response(null, { status: 500 }));
  assert.equal((await send(data)).status, 502);
});
