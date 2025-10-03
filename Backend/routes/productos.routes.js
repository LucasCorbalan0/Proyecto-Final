const express = require('express');
const router = express.Router();
const {
  createProducto,
  getAllProductos,
  getProductoById,
  updateProducto,
  deleteProducto
} = require('../controllers/productos.controller');

// POST /api/productos - Crear un nuevo producto
router.post('/', createProducto);

// GET /api/productos - Obtener todos los productos
router.get('/', getAllProductos);

// GET /api/productos/:id - Obtener un producto por ID
router.get('/:id', getProductoById);

// PUT /api/productos/:id - Actualizar un producto
router.put('/:id', updateProducto);

// DELETE /api/productos/:id - Eliminar un producto
router.delete('/:id', deleteProducto);

module.exports = router;