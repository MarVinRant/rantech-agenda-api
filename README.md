# RanTech Agenda API

## Sobre o projeto

A RanTech Agenda API é uma API REST simples, desenvolvida como atividade prática do curso da empresa, com o objetivo de aplicar os conhecimentos de Git, GitHub, versionamento de software e desenvolvimento colaborativo.

O projeto simula o gerenciamento de agendamentos de uma barbearia, permitindo consultar informações de clientes, profissionais e horários.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Express
- Git e GitHub

## Funcionalidades

**Implementadas na etapa de consultas:**

- Verificar se a API está funcionando.
- Listar os agendamentos cadastrados.
- Consultar um agendamento pelo ID.
- Retornar erro 404 quando o registro não for encontrado.

**Planejadas:**

- Criar novos agendamentos.
- Evitar conflitos de horários.
- Cancelar agendamentos.
- Filtrar agendamentos por data.

## Como executar

É necessário ter Node.js e npm instalados.

Após clonar o repositório, acesse a branch `develop`, entre na pasta do projeto e execute:

```bash
npm ci
node index.js
```

A API poderá ser acessada em `http://localhost:3000`.

## Endpoints de consulta

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verifica o funcionamento da API |
| GET | `/agendamentos` | Lista os agendamentos |
| GET | `/agendamentos/:id` | Consulta um agendamento específico |

Os dados são armazenados temporariamente em memória, sem banco de dados persistente nesta etapa.

## Organização do Git Flow

- `master`: versão estável do projeto.
- `develop`: integração das funcionalidades.
- `feature/*`: desenvolvimento de novas funcionalidades.
- `hotfix/*`: correções urgentes.

## Trabalho colaborativo

O projeto também será desenvolvido com a participação de outro integrante da equipe.

A contribuição deverá seguir este processo:

1. Clonar o repositório.
2. Acessar e atualizar a branch `develop`.
3. Criar uma branch específica para a funcionalidade.
4. Desenvolver e testar as alterações.
5. Registrar commits com mensagens claras.
6. Enviar a branch para o GitHub.
7. Abrir um Pull Request com destino à `develop`.
8. Aguardar a revisão e aprovação antes da integração.

### Funcionalidade destinada ao colaborador

Implementar um filtro de agendamentos por data, utilizando um parâmetro na rota de listagem.

A funcionalidade deve manter o comportamento atual da listagem quando nenhuma data for informada.

## Objetivo acadêmico

Demonstrar a utilização prática de Git, GitHub, Git Flow, commits, branches, Pull Requests, revisão de código e colaboração entre desenvolvedores.