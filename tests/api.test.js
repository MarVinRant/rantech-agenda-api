const { test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../index");

test("GET / responde corretamente", async () => {
  const servidor = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });

  try {
    const url = `http://127.0.0.1:${servidor.address().port}`;
    const resposta = await fetch(url);
    const dados = await resposta.json();

    assert.equal(resposta.status, 200);
    assert.equal(
      dados.mensagem,
      "RanTech Agenda API funcionando"
    );
  } finally {
    await new Promise((resolve) => servidor.close(resolve));
  }
});