const express = require('express');
const router = express.Router();
const {
  createCirugia,
  getAllCirugias,
  getCirugiaById,
  updateCirugia,
  deleteCirugia
} = require('../controllers/cirugias.controller');

// POST /api/cirugias - Crear una nueva cirugia
router.post('/', createCirugia);

// GET /api/cirugias - Obtener todas las cirugias
router.get('/', getAllCirugias);

// GET /api/cirugias/:id - Obtener una cirugia por ID
router.get('/:id', getCirugiaById);

// PUT /api/cirugias/:id - Actualizar una cirugia
router.put('/:id', updateCirugia);

// DELETE /api/cirugias/:id - Eliminar una cirugia
router.delete('/:id', deleteCirugia);

module.exports = router;