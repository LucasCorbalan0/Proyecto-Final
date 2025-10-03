const express = require('express');
const router = express.Router();
const {
  createStock,
  getAllStock,
  getStockById,
  updateStock,
  deleteStock
} = require('../controllers/stock.controller');

// POST /api/stock - Crear un nuevo registro de stock
router.post('/', createStock);

// GET /api/stock - Obtener todos los registros de stock
router.get('/', getAllStock);

// GET /api/stock/:id - Obtener un registro de stock por ID
router.get('/:id', getStockById);

// PUT /api/stock/:id - Actualizar un registro de stock
router.put('/:id', updateStock);

// DELETE /api/stock/:id - Eliminar un registro de stock
router.delete('/:id', deleteStock);

module.exports = router;