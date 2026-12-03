
const express = require("express");

const app = express();
const porta = 3000;

app.use(express.json());

// Dados iniciais
const agendamentos = [
  {
    id: 1,
    cliente: "Cliente Teste",
    barbeiro: "João",
    data: "2026-12-01",
    horario: "10:00",
    status: "confirmado"
  },
  {
    id: 2,
    cliente: "Maria",
    barbeiro: "Carlos",
    data: "2026-12-01",
    horario: "11:00",
    status: "confirmado"
  }
];

let proximoId = 3;

// Verificar funcionamento da API
app.get("/", (req, res) => {
  res.json({
    mensagem: "RanTech Agenda API funcionando"
  });
});

// Listar todos os agendamentos
app.get("/agendamentos", (req, res) => {
  res.json(agendamentos);
});

// Consultar agendamento pelo ID
app.get("/agendamentos/:id", (req, res) => {
  const id = Number(req.params.id);

  const agendamento = agendamentos.find(
    (item) => item.id === id
  );

  if (!agendamento) {
    return res.status(404).json({
      mensagem: "Agendamento não encontrado"
    });
  }

  return res.json(agendamento);
});

// Criar novo agendamento
app.post("/agendamentos", (req, res) => {
  const { cliente, barbeiro, data, horario } = req.body ?? {};

  // Validar campos obrigatórios
  const campos = [cliente, barbeiro, data, horario];

  if (
    campos.some(
      (campo) =>
        typeof campo !== "string" ||
        campo.trim() === ""
    )
  ) {
    return res.status(400).json({
      mensagem: "Todos os campos são obrigatórios"
    });
  }

  const novoCliente = cliente.trim();
  const novoBarbeiro = barbeiro.trim();
  const novaData = data.trim();
  const novoHorario = horario.trim();

  // Validar data e horário
  const dataInformada = new Date(`${novaData}T00:00:00Z`);

  const dataValida =
    /^\d{4}-\d{2}-\d{2}$/.test(novaData) &&
    !Number.isNaN(dataInformada.getTime()) &&
    dataInformada.toISOString().slice(0, 10) === novaData;

  const horarioValido =
    /^([01]\d|2[0-3]):[0-5]\d$/.test(novoHorario);

  if (!dataValida || !horarioValido) {
    return res.status(400).json({
      mensagem: "Data ou horário inválido"
    });
  }

  // Verificar se o barbeiro está ocupado
  const horarioOcupado = agendamentos.some(
    (item) =>
      item.barbeiro.toLowerCase() ===
        novoBarbeiro.toLowerCase() &&
      item.data === novaData &&
      item.horario === novoHorario &&
      item.status === "confirmado"
  );

  if (horarioOcupado) {
    return res.status(409).json({
      mensagem: "Este horário já está ocupado"
    });
  }

  // Criar agendamento
  const novoAgendamento = {
    id: proximoId++,
    cliente: novoCliente,
    barbeiro: novoBarbeiro,
    data: novaData,
    horario: novoHorario,
    status: "confirmado"
  };

  agendamentos.push(novoAgendamento);

  return res.status(201).json({
    mensagem: "Agendamento realizado e confirmado com sucesso",
    agendamento: novoAgendamento
  });
});

// Cancelar agendamento
app.patch("/agendamentos/:id/cancelar", (req, res) => {
  const id = Number(req.params.id);

  const agendamento = agendamentos.find(
    (item) => item.id === id
  );

  if (!agendamento) {
    return res.status(404).json({
      mensagem: "Agendamento não encontrado"
    });
  }

  if (agendamento.status === "cancelado") {
    return res.json({
      mensagem: "Agendamento já estava cancelado",
      agendamento
    });
  }

  agendamento.status = "cancelado";

  return res.json({
    mensagem: "Agendamento cancelado com sucesso",
    agendamento
  });
});

// Iniciar servidor
if (require.main === module) {
  app.listen(porta, () => {
    console.log(`Servidor iniciado na porta ${porta}`);
  });
}

module.exports = app;
