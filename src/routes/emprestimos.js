const express = require("express");
const router = express.Router();
const db = require("../database");


router.post("/", (req, res) => {
  const { id_livro, id_usuario, data_emprestimo, data_vencimento, status } = req.body;

  db.prepare(`
    INSERT INTO emprestimos (id_livro, id_usuario, data_emprestimo, data_vencimento, status)VALUES (?, ?, ?, ?, ?)
  `).run(id_livro, id_usuario, data_emprestimo, data_vencimento, status);

  res.send("Empréstimo criado");
});

router.put("/:id", (req, res) => {
  const { id_livro, id_usuario, data_emprestimo, data_vencimento, status } = req.body;

  db.prepare(`
    UPDATE emprestimos SET id_livro = ?, id_usuario = ?, data_emprestimo = ?, data_vencimento = ?, status = ?
    WHERE id = ?
  `).run(id_livro, id_usuario, data_emprestimo, data_vencimento, status, req.params.id);

  res.send("Empréstimo atualizado");
});


router.get("/", (req, res) => {
  const emprestimos = db.prepare(`SELECT * FROM emprestimos ORDER BY id DESC`).all();

  res.json(emprestimos);
});


router.get("/usuario/:id", (req, res) => {
  const lista = db.prepare(`SELECT * FROM emprestimos WHERE id_usuario = ?`).all(req.params.id);

  res.json(lista);
});


router.get("/status/:status", (req, res) => {
  const lista = db.prepare(` SELECT * FROM emprestimos WHERE status = ?`).all(req.params.status);

  res.json(lista);
});

module.exports = router;