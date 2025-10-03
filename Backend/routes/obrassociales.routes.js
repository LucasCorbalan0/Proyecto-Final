const express = require('express');
const router = express.Router();
const {
  createObraSocial,
  getAllObrasSociales,
  getObraSocialById,
  updateObraSocial,
  deleteObraSocial
} = require('../controllers/obrassociales.controller');

// POST /api/obrassociales - Crear una nueva obra social
router.post('/', createObraSocial);

// GET /api/obrassociales - Obtener todas las obras sociales
router.get('/', getAllObrasSociales);

// GET /api/obrassociales/:id - Obtener una obra social por ID
router.get('/:id', getObraSocialById);

// PUT /api/obrassociales/:id - Actualizar una obra social
router.put('/:id', updateObraSocial);

// DELETE /api/obrassociales/:id - Eliminar una obra social
router.delete('/:id', deleteObraSocial);

module.exports = router;