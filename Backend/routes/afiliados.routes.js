const express = require('express');
const router = express.Router();
const {
  createAfiliado,
  getAllAfiliados,
  getAfiliadoById,
  updateAfiliado,
  deleteAfiliado
} = require('../controllers/afiliados.controller');

// POST /api/afiliados - Crear un nuevo afiliado
router.post('/', createAfiliado);

// GET /api/afiliados - Obtener todos los afiliados
router.get('/', getAllAfiliados);

// GET /api/afiliados/:id - Obtener un afiliado por ID
router.get('/:id', getAfiliadoById);

// PUT /api/afiliados/:id - Actualizar un afiliado
router.put('/:id', updateAfiliado);

// DELETE /api/afiliados/:id - Eliminar un afiliado
router.delete('/:id', deleteAfiliado);

module.exports = router;