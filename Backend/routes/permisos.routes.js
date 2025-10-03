const express = require('express');
const router = express.Router();
const {
  createPermiso,
  getAllPermisos,
  getPermisoById,
  updatePermiso,
  deletePermiso
} = require('../controllers/permisos.controller');

// POST /api/permisos - Crear un nuevo permiso
router.post('/', createPermiso);

// GET /api/permisos - Obtener todos los permisos
router.get('/', getAllPermisos);

// GET /api/permisos/:id - Obtener un permiso por ID
router.get('/:id', getPermisoById);

// PUT /api/permisos/:id - Actualizar un permiso
router.put('/:id', updatePermiso);

// DELETE /api/permisos/:id - Eliminar un permiso
router.delete('/:id', deletePermiso);

module.exports = router;