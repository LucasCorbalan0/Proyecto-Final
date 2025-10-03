const express = require('express');
const router = express.Router();
const {
  createEnfermero,
  getAllEnfermeros,
  getEnfermeroById,
  updateEnfermero,
  deleteEnfermero
} = require('../controllers/enfermeros.controller');

// POST /api/enfermeros - Crear un nuevo enfermero
router.post('/', createEnfermero);

// GET /api/enfermeros - Obtener todos los enfermeros
router.get('/', getAllEnfermeros);

// GET /api/enfermeros/:id - Obtener un enfermero por ID
router.get('/:id', getEnfermeroById);

// PUT /api/enfermeros/:id - Actualizar un enfermero
router.put('/:id', updateEnfermero);

// DELETE /api/enfermeros/:id - Eliminar un enfermero
router.delete('/:id', deleteEnfermero);

module.exports = router;