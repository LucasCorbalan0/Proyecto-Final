const express = require('express');
const router = express.Router();
const {
  createAuditoria,
  getAllAuditorias,
  getAuditoriaById,
  updateAuditoria,
  deleteAuditoria
} = require('../controllers/auditorias.controller');

// POST /api/auditorias - Crear una nueva auditoria
router.post('/', createAuditoria);

// GET /api/auditorias - Obtener todas las auditorias
router.get('/', getAllAuditorias);

// GET /api/auditorias/:id - Obtener una auditoria por ID
router.get('/:id', getAuditoriaById);

// PUT /api/auditorias/:id - Actualizar una auditoria
router.put('/:id', updateAuditoria);

// DELETE /api/auditorias/:id - Eliminar una auditoria
router.delete('/:id', deleteAuditoria);

module.exports = router;