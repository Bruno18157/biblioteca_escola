const express = require('express');
const router = express.Router();

const alunoController = require("../controllers/aluno.controller");

router.post("/aluno", alunoController.cadastrarAluno);
router.get("/aluno", alunoController.listarAlunos);
router.put("/aluno", alunoController.atualizarAluno);
router.delete("/aluno/:id", alunoController.excluirAluno);

module.exports = router;