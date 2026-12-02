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

async function testarAPI(executar) {
  const servidor = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });

  try {
    const url = `http://127.0.0.1:${servidor.address().port}`;
    await executar(url);
  } finally {
    await new Promise((resolve) => servidor.close(resolve));
  }
}

test("GET /agendamentos retorna lista", async () => {
  await testarAPI(async (url) => {
    const resposta = await fetch(`${url}/agendamentos`);
    const dados = await resposta.json();

    assert.equal(resposta.status, 200);
    assert.ok(Array.isArray(dados));
  });
});

test("GET /agendamentos/999 retorna 404", async () => {
  await testarAPI(async (url) => {
    const resposta = await fetch(`${url}/agendamentos/999`);
    const dados = await resposta.json();

    assert.equal(resposta.status, 404);
    assert.equal(
      dados.mensagem,
      "Agendamento não encontrado"
    );
  });
});


test("POST /agendamentos cria agendamento", async () => {
  await testarAPI(async (url) => {
    const resposta = await fetch(`${url}/agendamentos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cliente: "Ana Teste",
        barbeiro: "Roberto Teste",
        data: "2027-01-15",
        horario: "15:00"
      })
    });

    const dados = await resposta.json();

    assert.equal(resposta.status, 201);
    assert.ok(dados.agendamento.id);
    assert.equal(dados.agendamento.cliente, "Ana Teste");
  });
});


test("POST /agendamentos sem cliente retorna 400", async () => {
  await testarAPI(async (url) => {
    const resposta = await fetch(`${url}/agendamentos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        barbeiro: "Roberto Teste",
        data: "2027-01-15",
        horario: "15:00"
      })
    });

    const dados = await resposta.json();

    assert.equal(resposta.status, 400);
    assert.equal(
      dados.mensagem,
      "Todos os campos são obrigatórios"
    );
  });
});


test("POST /agendamentos impede horario duplicado", async () => {
  await testarAPI(async (url) => {
    const agendamento = {
      cliente: "Pedro Teste",
      barbeiro: "Barbeiro Duplicidade",
      data: "2027-02-10",
      horario: "16:00"
    };

    const primeiraResposta = await fetch(`${url}/agendamentos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(agendamento)
    });

    assert.equal(primeiraResposta.status, 201);

    const segundaResposta = await fetch(`${url}/agendamentos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...agendamento,
        cliente: "Maria Teste"
      })
    });

    const dados = await segundaResposta.json();

    assert.equal(segundaResposta.status, 409);
    assert.equal(
      dados.mensagem,
      "Este horário já está ocupado"
    );
  });
});


test("PATCH /agendamentos/:id/cancelar cancela agendamento", async () => {
  await testarAPI(async (url) => {
    // Primeiro, criar um agendamento
    const respostaCriacao = await fetch(`${url}/agendamentos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cliente: "Carlos Teste",
        barbeiro: "Barbeiro Cancelamento",
        data: "2027-03-15",
        horario: "14:00"
      })
    });

    assert.equal(respostaCriacao.status, 201);

    const dadosCriacao = await respostaCriacao.json();
    const id = dadosCriacao.agendamento.id;

    // Depois, cancelar o agendamento criado
    const respostaCancelamento = await fetch(
      `${url}/agendamentos/${id}/cancelar`,
      {
        method: "PATCH"
      }
    );

    // Verificar se o cancelamento funcionou
    assert.equal(respostaCancelamento.status, 200);
  });
});


test("PATCH /agendamentos/999999/cancelar retorna 404", async () => {
  await testarAPI(async (url) => {
    const resposta = await fetch(
      `${url}/agendamentos/999999/cancelar`,
      {
        method: "PATCH"
      }
    );

    assert.equal(resposta.status, 404);
  });
});

