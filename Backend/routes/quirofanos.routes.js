const express = require('express');
const router = express.Router();
const {
  createQuirofano,
  getAllQuirofanos,
  getQuirofanoById,
  updateQuirofano,
  deleteQuirofano
} = require('../controllers/quirofanos.controller');

// POST /api/quirofanos - Crear un nuevo quirófano
router.post('/', createQuirofano);

// GET /api/quirofanos - Obtener todos los quirófanos
router.get('/', getAllQuirofanos);

// GET /api/quirofanos/:id - Obtener un quirófano por ID
router.get('/:id', getQuirofanoById);

// PUT /api/quirofanos/:id - Actualizar un quirófano
router.put('/:id', updateQuirofano);

// DELETE /api/quirofanos/:id - Eliminar un quirófano
router.delete('/:id', deleteQuirofano);

module.exports = router;