const express = require('express');
const locacaoController = require('../controllers/locacao.controller');

const locacaoRoutes = express.Router();


locacaoRoutes.post('/locacao/cadastrar', locacaoController.cadastrarLocacao);

locacaoRoutes.get('/locacao/listar', locacaoController.listarLocacoes);

locacaoRoutes.get('/locacao/:id', locacaoController.buscarLocacao);

locacaoRoutes.put('/locacao/atualizar/:id', locacaoController.atualizarLocacao);

locacaoRoutes.delete('/locacao/excluir/:id', locacaoController.excluirLocacao);

locacaoRoutes.get('/locacao/categoria/:categoria', locacaoController.totalPorCategoria);

locacaoRoutes.get('/locacao/aluno/:nome', locacaoController.totalPorAluno);

locacaoRoutes.get('/locacao/equipamento/:nome', locacaoController.totalPorEquipamento);

module.exports = locacaoRoutes;
