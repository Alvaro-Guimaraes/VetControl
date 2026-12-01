
const express = require("express");
const db = require("./database");

const app = express();
const PORT = 3000;

app.use(express.json());
const path = require("node:path");

app.use(express.static(
  path.join(__dirname, "../frontend")
));


// Listar animais cadastrados
app.get("/animais", (req, res) => {
  const animais = db
    .prepare("SELECT * FROM animais ORDER BY id DESC")
    .all();

  res.json(animais);
});

// Cadastrar um novo animal
app.post("/animais", (req, res) => {
  const { nome, especie, raca, idade, tutor } = req.body;

  if (
    typeof nome !== "string" ||
    !nome.trim() ||
    typeof especie !== "string" ||
    !especie.trim() ||
    typeof tutor !== "string" ||
    !tutor.trim()
  ) {
    return res.status(400).json({
      erro: "Nome, espécie e tutor são obrigatórios."
    });
  }

  if (
    idade != null &&
    (!Number.isInteger(idade) || idade < 0)
  ) {
    return res.status(400).json({
      erro: "A idade deve ser um número inteiro não negativo."
    });
  }

  const resultado = db.prepare(`
    INSERT INTO animais
    (nome, especie, raca, idade, tutor)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    nome.trim(),
    especie.trim(),
    typeof raca === "string" ? raca.trim() : null,
    idade ?? null,
    tutor.trim()
  );

  res.status(201).json({
    mensagem: "Animal cadastrado com sucesso!",
    id: Number(resultado.lastInsertRowid)
  });
});


 // Registrar atendimento veterinário
app.post("/servicos", (req, res) => {
  const {
    animal_id,
    tipo,
    data_atendimento,
    descricao
  } = req.body;

  if (
    !Number.isInteger(animal_id) ||
    animal_id <= 0 ||
    typeof tipo !== "string" ||
    !tipo.trim() ||
    typeof data_atendimento !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data_atendimento)
  ) {
    return res.status(400).json({
      erro: "Informe animal, tipo e data válida."
    });
  }

  const animal = db.prepare(
    "SELECT id FROM animais WHERE id = ?"
  ).get(animal_id);

  if (!animal) {
    return res.status(404).json({
      erro: "Animal não encontrado."
    });
  }

  const resultado = db.prepare(`
    INSERT INTO servicos
    (animal_id, tipo, data_atendimento, descricao)
    VALUES (?, ?, ?, ?)
  `).run(
    animal_id,
    tipo.trim(),
    data_atendimento,
    typeof descricao === "string" ? descricao.trim() : null
  );

  res.status(201).json({
    mensagem: "Atendimento registrado com sucesso!",
    id: Number(resultado.lastInsertRowid)
  });
});

// Consultar histórico de um animal
app.get("/animais/:id/servicos", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: "ID inválido."
    });
  }

  const animal = db.prepare(
    "SELECT id FROM animais WHERE id = ?"
  ).get(id);

  if (!animal) {
    return res.status(404).json({
      erro: "Animal não encontrado."
    });
  }

  const historico = db.prepare(`
    SELECT id, animal_id, tipo,
           data_atendimento, descricao
    FROM servicos
    WHERE animal_id = ?
    ORDER BY data_atendimento DESC, id DESC
  `).all(id);

  res.json(historico);
});

app.listen(PORT, () => {
  console.log(
    `Servidor rodando em http://localhost:${PORT}`
  );
});
