const express = require('express');
const router = express.Router();
const {
  createEspecialidad,
  getAllEspecialidades,
  getEspecialidadById,
  updateEspecialidad,
  deleteEspecialidad
} = require('../controllers/especialidades.controller');

// POST /api/especialidades - Crear una nueva especialidad
router.post('/', createEspecialidad);

// GET /api/especialidades - Obtener todas las especialidades
router.get('/', getAllEspecialidades);

// GET /api/especialidades/:id - Obtener una especialidad por ID
router.get('/:id', getEspecialidadById);

// PUT /api/especialidades/:id - Actualizar una especialidad
router.put('/:id', updateEspecialidad);

// DELETE /api/especialidades/:id - Eliminar una especialidad
router.delete('/:id', deleteEspecialidad);

module.exports = router;