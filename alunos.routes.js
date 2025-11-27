const express = require('express'); 
const alunosController = require("../controllers/alunos.controller");

const alunosRoutes = express.Router();

alunosRoutes.post('/aluno/cadastrar', alunosController.cadastrarAluno);

alunosRoutes.get('/aluno/listar', alunosController.listarAlunos);

alunosRoutes.get('/aluno/busca/:id', alunosController.buscarAluno);

alunosRoutes.put('/aluno/atualizar/:id', alunosController.atualizarAluno);

alunosRoutes.delete('/aluno/excluir/:id', alunosController.excluirAluno);

module.exports = alunosRoutes;
