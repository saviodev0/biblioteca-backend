const express = require('express');
const db = require('./src/database.js');
const app = express();
const port = 3000;


app.use(express.json());



const livrosRoutes = require("./src/routes/livros");
const usuariosRoutes = require("./src/routes/usuarios");
const emprestimosRoutes = require("./src/routes/emprestimos");


app.use("/livros",livrosRoutes);
app.use("/usuarios",usuariosRoutes);
app.use("/emprestimos",emprestimosRoutes);




app.listen(port, () => {
    console.log(`Server rodando na porta ${port}`)
});