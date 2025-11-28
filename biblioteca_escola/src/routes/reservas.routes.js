const express = require('express');
const router = express.Router();

const reservasController = require("../controllers/reservas.controller");

router.post("/reservas", reservasController.cadastrarReserva);
router.get("/reservas", reservasController.listarReservas);
router.put("/reservas", reservasController.atualizarReserva);
router.delete("/reservas/:id", reservasController.excluirReserva);

module.exports = router;