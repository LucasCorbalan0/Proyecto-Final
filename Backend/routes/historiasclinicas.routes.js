const express = require('express');
const router = express.Router();
const {
  createHistoriaClinica,
  getAllHistoriasClinicas,
  getHistoriaClinicaById,
  updateHistoriaClinica,
  deleteHistoriaClinica
} = require('../controllers/historiasclinicas.controller');

// POST /api/historiasclinicas - Crear una nueva historia clínica
router.post('/', createHistoriaClinica);

// GET /api/historiasclinicas - Obtener todas las historias clínicas
router.get('/', getAllHistoriasClinicas);

// GET /api/historiasclinicas/:id - Obtener una historia clínica por ID
router.get('/:id', getHistoriaClinicaById);

// PUT /api/historiasclinicas/:id - Actualizar una historia clínica
router.put('/:id', updateHistoriaClinica);

// DELETE /api/historiasclinicas/:id - Eliminar una historia clínica
router.delete('/:id', deleteHistoriaClinica);

module.exports = router;