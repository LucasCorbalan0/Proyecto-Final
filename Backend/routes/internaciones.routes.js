const express = require('express');
const router = express.Router();
const {
  createInternacion,
  getAllInternaciones,
  getInternacionById,
  updateInternacion,
  deleteInternacion
} = require('../controllers/internaciones.controller');

// POST /api/internaciones - Crear una nueva internación
router.post('/', createInternacion);

// GET /api/internaciones - Obtener todas las internaciones
router.get('/', getAllInternaciones);

// GET /api/internaciones/:id - Obtener una internación por ID
router.get('/:id', getInternacionById);

// PUT /api/internaciones/:id - Actualizar una internación
router.put('/:id', updateInternacion);

// DELETE /api/internaciones/:id - Eliminar una internación
router.delete('/:id', deleteInternacion);

module.exports = router;