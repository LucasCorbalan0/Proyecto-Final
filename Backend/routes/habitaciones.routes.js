const express = require('express');
const router = express.Router();
const {
  createHabitacion,
  getAllHabitaciones,
  getHabitacionById,
  updateHabitacion,
  deleteHabitacion
} = require('../controllers/habitaciones.controller');

// POST /api/habitaciones - Crear una nueva habitación
router.post('/', createHabitacion);

// GET /api/habitaciones - Obtener todas las habitaciones
router.get('/', getAllHabitaciones);

// GET /api/habitaciones/:id - Obtener una habitación por ID
router.get('/:id', getHabitacionById);

// PUT /api/habitaciones/:id - Actualizar una habitación
router.put('/:id', updateHabitacion);

// DELETE /api/habitaciones/:id - Eliminar una habitación
router.delete('/:id', deleteHabitacion);

module.exports = router;