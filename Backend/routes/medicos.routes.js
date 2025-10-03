const express = require('express');
const router = express.Router();
const {
  createMedico,
  getAllMedicos,
  getMedicoById,
  updateMedico,
  deleteMedico
} = require('../controllers/medicos.controller');

// POST /api/medicos - Crear un nuevo médico
router.post('/', createMedico);

// GET /api/medicos - Obtener todos los médicos
router.get('/', getAllMedicos);

// GET /api/medicos/:id - Obtener un médico por ID
router.get('/:id', getMedicoById);

// PUT /api/medicos/:id - Actualizar un médico
router.put('/:id', updateMedico);

// DELETE /api/medicos/:id - Eliminar un médico
router.delete('/:id', deleteMedico);

module.exports = router;