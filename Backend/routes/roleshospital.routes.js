const express = require('express');
const router = express.Router();
const {
  createRolHospital,
  getAllRolesHospital,
  getRolHospitalById,
  updateRolHospital,
  deleteRolHospital
} = require('../controllers/roleshospital.controller');

// POST /api/roles-hospital - Crear un nuevo rol de hospital
router.post('/', createRolHospital);

// GET /api/roles-hospital - Obtener todos los roles de hospital
router.get('/', getAllRolesHospital);

// GET /api/roles-hospital/:id - Obtener un rol de hospital por ID
router.get('/:id', getRolHospitalById);

// PUT /api/roles-hospital/:id - Actualizar un rol de hospital
router.put('/:id', updateRolHospital);

// DELETE /api/roles-hospital/:id - Eliminar un rol de hospital
router.delete('/:id', deleteRolHospital);

module.exports = router;