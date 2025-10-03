const express = require('express');
const router = express.Router();
const {
  createProveedor,
  getAllProveedores,
  getProveedorById,
  updateProveedor,
  deleteProveedor
} = require('../controllers/proveedores.controller');

// POST /api/proveedores - Crear un nuevo proveedor
router.post('/', createProveedor);

// GET /api/proveedores - Obtener todos los proveedores
router.get('/', getAllProveedores);

// GET /api/proveedores/:id - Obtener un proveedor por ID
router.get('/:id', getProveedorById);

// PUT /api/proveedores/:id - Actualizar un proveedor
router.put('/:id', updateProveedor);

// DELETE /api/proveedores/:id - Eliminar un proveedor
router.delete('/:id', deleteProveedor);

module.exports = router;