const express = require('express');
const router = express.Router();
const {
  createEstudioMedico,
  getAllEstudiosMedicos,
  getEstudioMedicoById,
  updateEstudioMedico,
  deleteEstudioMedico
} = require('../controllers/estudiosmedicos.controller');

// POST /api/estudiosmedicos - Crear un nuevo estudio médico
router.post('/', createEstudioMedico);

// GET /api/estudiosmedicos - Obtener todos los estudios médicos
router.get('/', getAllEstudiosMedicos);

// GET /api/estudiosmedicos/:id - Obtener un estudio médico por ID
router.get('/:id', getEstudioMedicoById);

// PUT /api/estudiosmedicos/:id - Actualizar un estudio médico
router.put('/:id', updateEstudioMedico);

// DELETE /api/estudiosmedicos/:id - Eliminar un estudio médico
router.delete('/:id', deleteEstudioMedico);

module.exports = router;