require("dotenv").config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const locacaoRoutes = require("./src/routes/locacao.routes");
const alunosRoutes = require("./src/routes/alunos.routes");
const equipamentosRoutes = require("./src/routes/equipamentos.routes");

app.use(express.json());
app.use(cors());

app.use(locacaoRoutes);
app.use(alunosRoutes);
app.use(equipamentosRoutes);

app.listen(port, () => {
    console.log('Servidor online na ' + port);
})