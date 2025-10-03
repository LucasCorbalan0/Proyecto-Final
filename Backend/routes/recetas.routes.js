const express = require('express');
const router = express.Router();
const {
  createReceta,
  getAllRecetas,
  getRecetaById,
  updateReceta,
  deleteReceta
} = require('../controllers/recetas.controller');

// POST /api/recetas - Crear una nueva receta
router.post('/', createReceta);

// GET /api/recetas - Obtener todas las recetas
router.get('/', getAllRecetas);

// GET /api/recetas/:id - Obtener una receta por ID
router.get('/:id', getRecetaById);

// PUT /api/recetas/:id - Actualizar una receta
router.put('/:id', updateReceta);

// DELETE /api/recetas/:id - Eliminar una receta
router.delete('/:id', deleteReceta);

module.exports = router;