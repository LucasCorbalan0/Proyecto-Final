const express = require('express');
const router = express.Router();
const {
  createTurno,
  getAllTurnos,
  getTurnoById,
  updateTurno,
  deleteTurno
} = require('../controllers/turnos.controller');

// POST /api/turnos - Crear un nuevo turno
router.post('/', createTurno);

// GET /api/turnos - Obtener todos los turnos
router.get('/', getAllTurnos);

// GET /api/turnos/:id - Obtener un turno por ID
router.get('/:id', getTurnoById);

// PUT /api/turnos/:id - Actualizar un turno
router.put('/:id', updateTurno);

// DELETE /api/turnos/:id - Eliminar un turno
router.delete('/:id', deleteTurno);

module.exports = router;