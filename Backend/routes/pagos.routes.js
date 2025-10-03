const express = require('express');
const router = express.Router();
const {
  createPago,
  getAllPagos,
  getPagoById,
  updatePago,
  deletePago
} = require('../controllers/pagos.controller');

// POST /api/pagos - Crear un nuevo pago
router.post('/', createPago);

// GET /api/pagos - Obtener todos los pagos
router.get('/', getAllPagos);

// GET /api/pagos/:id - Obtener un pago por ID
router.get('/:id', getPagoById);

// PUT /api/pagos/:id - Actualizar un pago
router.put('/:id', updatePago);

// DELETE /api/pagos/:id - Eliminar un pago
router.delete('/:id', deletePago);

module.exports = router;