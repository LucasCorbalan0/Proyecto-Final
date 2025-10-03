const express = require('express');
const router = express.Router();
const {
  createCama,
  getAllCamas,
  getCamaById,
  updateCama,
  deleteCama
} = require('../controllers/camas.controller');

// POST /api/camas - Crear una nueva cama
router.post('/', createCama);

// GET /api/camas - Obtener todas las camas
router.get('/', getAllCamas);

// GET /api/camas/:id - Obtener una cama por ID
router.get('/:id', getCamaById);

// PUT /api/camas/:id - Actualizar una cama
router.put('/:id', updateCama);

// DELETE /api/camas/:id - Eliminar una cama
router.delete('/:id', deleteCama);

module.exports = router;