const express = require('express');
const router = express.Router();
const {
  createRolSistema,
  getAllRolesSistema,
  getRolSistemaById,
  updateRolSistema,
  deleteRolSistema
} = require('../controllers/rolessistema.controller');

// POST /api/roles-sistema - Crear un nuevo rol de sistema
router.post('/', createRolSistema);

// GET /api/roles-sistema - Obtener todos los roles de sistema
router.get('/', getAllRolesSistema);

// GET /api/roles-sistema/:id - Obtener un rol de sistema por ID
router.get('/:id', getRolSistemaById);

// PUT /api/roles-sistema/:id - Actualizar un rol de sistema
router.put('/:id', updateRolSistema);

// DELETE /api/roles-sistema/:id - Eliminar un rol de sistema
router.delete('/:id', deleteRolSistema);

module.exports = router;