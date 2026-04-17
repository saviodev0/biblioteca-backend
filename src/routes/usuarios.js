const express = require("express");
const router = express.Router();
const db = require("../database");


router.post("/", (req, res) => {
  const { nome, cpf, telefone, email } = req.body;

  try {
    db.prepare(`INSERT INTO usuarios (nome, cpf, telefone, email) VALUES (?, ?, ?, ?)
    `).run(nome, cpf, telefone, email);

    res.send("Usuário cadastrado");
  } catch (error) {
    res.status(400).send("Erro: CPF ou email já cadastrado");
  }
});


router.get("/:cpf", (req, res) => {
  const usuario = db.prepare("SELECT * FROM usuarios WHERE cpf = ?").get(req.params.cpf);

  if (!usuario) {
    return res.status(404).send("Usuário não encontrado");
  }

  res.json(usuario);
});


router.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM usuarios WHERE id = ?").run(req.params.id);
  res.send("Usuário deletado");
});

module.exports = router;