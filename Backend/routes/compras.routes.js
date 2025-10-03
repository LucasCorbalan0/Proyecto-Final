const express = require('express');
const router = express.Router();
const {
  createCompra,
  getAllCompras,
  getCompraById,
  updateCompra,
  deleteCompra
} = require('../controllers/compras.controller');

// POST /api/compras - Crear una nueva compra
router.post('/', createCompra);

// GET /api/compras - Obtener todas las compras
router.get('/', getAllCompras);

// GET /api/compras/:id - Obtener una compra por ID
router.get('/:id', getCompraById);

// PUT /api/compras/:id - Actualizar una compra
router.put('/:id', updateCompra);

// DELETE /api/compras/:id - Eliminar una compra
router.delete('/:id', deleteCompra);

module.exports = router;