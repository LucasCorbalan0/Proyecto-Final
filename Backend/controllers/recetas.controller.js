const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva receta
const createReceta = async (req, res) => {
  try {
    const { id_consulta, fecha_emision, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO recetas (id_consulta, fecha_emision, observaciones) VALUES (?, ?, ?)',
      [id_consulta, fecha_emision, observaciones]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Receta creada exitosamente',
      data: { id_receta: result.insertId, id_consulta, fecha_emision, observaciones }
    });
  } catch (error) {
    console.error('Error al crear receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las recetas
const getAllRecetas = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM recetas');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener recetas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una receta por ID
const getRecetaById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM recetas WHERE id_receta = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Receta no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una receta
const updateReceta = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_consulta, fecha_emision, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE recetas SET id_consulta = ?, fecha_emision = ?, observaciones = ? WHERE id_receta = ?',
      [id_consulta, fecha_emision, observaciones, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Receta no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Receta actualizada exitosamente',
      data: { id_receta: id, id_consulta, fecha_emision, observaciones }
    });
  } catch (error) {
    console.error('Error al actualizar receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una receta
const deleteReceta = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM recetas WHERE id_receta = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Receta no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Receta eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createReceta,
  getAllRecetas,
  getRecetaById,
  updateReceta,
  deleteReceta
};