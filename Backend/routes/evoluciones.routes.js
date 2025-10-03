const express = require('express');
const router = express.Router();
const {
  createEvolucion,
  getAllEvoluciones,
  getEvolucionById,
  updateEvolucion,
  deleteEvolucion
} = require('../controllers/evoluciones.controller');

// POST /api/evoluciones - Crear una nueva evolución
router.post('/', createEvolucion);

// GET /api/evoluciones - Obtener todas las evoluciones
router.get('/', getAllEvoluciones);

// GET /api/evoluciones/:id - Obtener una evolución por ID
router.get('/:id', getEvolucionById);

// PUT /api/evoluciones/:id - Actualizar una evolución
router.put('/:id', updateEvolucion);

// DELETE /api/evoluciones/:id - Eliminar una evolución
router.delete('/:id', deleteEvolucion);

module.exports = router;