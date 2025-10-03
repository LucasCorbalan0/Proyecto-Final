const express = require('express');
const router = express.Router();
const {
  createFacturacion,
  getAllFacturaciones,
  getFacturacionById,
  updateFacturacion,
  deleteFacturacion
} = require('../controllers/facturacion.controller');

// POST /api/facturacion - Crear una nueva facturación
router.post('/', createFacturacion);

// GET /api/facturacion - Obtener todas las facturaciones
router.get('/', getAllFacturaciones);

// GET /api/facturacion/:id - Obtener una facturación por ID
router.get('/:id', getFacturacionById);

// PUT /api/facturacion/:id - Actualizar una facturación
router.put('/:id', updateFacturacion);

// DELETE /api/facturacion/:id - Eliminar una facturación
router.delete('/:id', deleteFacturacion);

module.exports = router;