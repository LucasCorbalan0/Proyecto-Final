const express = require('express');
const router = express.Router();
const {
  createPaciente,
  getAllPacientes,
  getPacienteById,
  updatePaciente,
  deletePaciente
} = require('../controllers/pacientes.controller');

// POST /api/pacientes - Crear un nuevo paciente
router.post('/', createPaciente);

// GET /api/pacientes - Obtener todos los pacientes
router.get('/', getAllPacientes);

// GET /api/pacientes/:id - Obtener un paciente por ID
router.get('/:id', getPacienteById);

// PUT /api/pacientes/:id - Actualizar un paciente
router.put('/:id', updatePaciente);

// DELETE /api/pacientes/:id - Eliminar un paciente
router.delete('/:id', deletePaciente);

module.exports = router;