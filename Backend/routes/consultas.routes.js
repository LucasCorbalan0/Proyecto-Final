const express = require('express');
const router = express.Router();
const {
  createConsulta,
  getAllConsultas,
  getConsultaById,
  updateConsulta,
  deleteConsulta
} = require('../controllers/consultas.controller');

// POST /api/consultas - Crear una nueva consulta
router.post('/', createConsulta);

// GET /api/consultas - Obtener todas las consultas
router.get('/', getAllConsultas);

// GET /api/consultas/:id - Obtener una consulta por ID
router.get('/:id', getConsultaById);

// PUT /api/consultas/:id - Actualizar una consulta
router.put('/:id', updateConsulta);

// DELETE /api/consultas/:id - Eliminar una consulta
router.delete('/:id', deleteConsulta);

module.exports = router;