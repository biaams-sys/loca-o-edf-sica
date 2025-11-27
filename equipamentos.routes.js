const express = require('express'); 
const equipamentosController = require("../controllers/equipamentos.controller");

const equipamentosRoutes = express.Router();

equipamentosRoutes.post('/equipa/cadastrar', equipamentosController.cadastrarEquipa);
equipamentosRoutes.get('/equipa/listar', equipamentosController.listarEquipa);
equipamentosRoutes.get('/equipa/busca/:id', equipamentosController.buscarEquipa);
equipamentosRoutes.put('/equipa/atualizar/:id', equipamentosController.atualizarEquipa);
equipamentosRoutes.delete('/equipa/excluir/:id', equipamentosController.excluirEquipa);

module.exports = equipamentosRoutes;
