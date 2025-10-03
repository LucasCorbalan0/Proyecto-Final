const express = require('express');
const router = express.Router();
const {
  createRecetaDetalle,
  getAllRecetasDetalle,
  getRecetaDetalleById,
  updateRecetaDetalle,
  deleteRecetaDetalle
} = require('../controllers/recetas_detalle.controller');

// POST /api/recetas-detalle - Crear un nuevo detalle de receta
router.post('/', createRecetaDetalle);

// GET /api/recetas-detalle - Obtener todos los detalles de recetas
router.get('/', getAllRecetasDetalle);

// GET /api/recetas-detalle/:id - Obtener un detalle de receta por ID
router.get('/:id', getRecetaDetalleById);

// PUT /api/recetas-detalle/:id - Actualizar un detalle de receta
router.put('/:id', updateRecetaDetalle);

// DELETE /api/recetas-detalle/:id - Eliminar un detalle de receta
router.delete('/:id', deleteRecetaDetalle);

module.exports = router;