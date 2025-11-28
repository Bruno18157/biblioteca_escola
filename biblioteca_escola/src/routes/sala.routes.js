const express = require('express');
const router = express.Router();

const salaController = require("../controllers/sala.controller");

router.post("/sala", salaController.cadastrarSala);
router.get("/sala", salaController.listarSalas);
router.put("/sala", salaController.atualizarSala);
router.delete("/sala/:id", salaController.deletarSala);

module.exports = router;