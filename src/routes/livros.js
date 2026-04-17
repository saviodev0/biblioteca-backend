const express = require("express");
const router = express.Router();
const db = require("../database");


router.post("/", (req, res) => {
  const { nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status } = req.body;
  const start = db.prepare(`
    INSERT INTO livros (nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  start.run(nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status);

  res.send("Livro cadastrado com sucesso");
});


router.get("/", (req, res) => {
  const livros = db.prepare("SELECT * FROM livros").all();
  res.json(livros);
});


router.get("/buscar/:nome", (req, res) => {
  const nome = `%${req.params.nome}%`;

  const livros = db.prepare("SELECT * FROM livros WHERE nome LIKE ?").all(nome);

  res.json(livros);
});


router.put("/:id", (req, res) => {
  const { nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status } = req.body;

  db.prepare(`
    UPDATE livros SET  nome = ?, autores = ?, data_publicacao = ?, qtd_paginas = ?,  num_edicao = ?, categoria = ?, status = ? WHERE id = ?
  `).run(nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status, req.params.id);

  res.send("Livro atualizado");
});


router.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM livros WHERE id = ?").run(req.params.id);
  res.send("Livro deletado");
});


router.get("/copias", (req, res) => {
  const resultado = db.prepare(`SELECT nome, num_edicao, COUNT(*) as quantidade FROM livros GROUP BY nome, num_edicao
  `).all();

  res.json(resultado);
});

module.exports = router;