const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo detalle de receta
const createRecetaDetalle = async (req, res) => {
  try {
    const { id_receta, medicamento, dosis, frecuencia, duracion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO recetas_detalle (id_receta, medicamento, dosis, frecuencia, duracion) VALUES (?, ?, ?, ?, ?)',
      [id_receta, medicamento, dosis, frecuencia, duracion]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Detalle de receta creado exitosamente',
      data: { id_detalle: result.insertId, id_receta, medicamento, dosis, frecuencia, duracion }
    });
  } catch (error) {
    console.error('Error al crear detalle de receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los detalles de recetas
const getAllRecetasDetalle = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM recetas_detalle');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener detalles de recetas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un detalle de receta por ID
const getRecetaDetalleById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM recetas_detalle WHERE id_detalle = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Detalle de receta no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener detalle de receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un detalle de receta
const updateRecetaDetalle = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_receta, medicamento, dosis, frecuencia, duracion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE recetas_detalle SET id_receta = ?, medicamento = ?, dosis = ?, frecuencia = ?, duracion = ? WHERE id_detalle = ?',
      [id_receta, medicamento, dosis, frecuencia, duracion, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Detalle de receta no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Detalle de receta actualizado exitosamente',
      data: { id_detalle: id, id_receta, medicamento, dosis, frecuencia, duracion }
    });
  } catch (error) {
    console.error('Error al actualizar detalle de receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un detalle de receta
const deleteRecetaDetalle = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM recetas_detalle WHERE id_detalle = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Detalle de receta no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Detalle de receta eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar detalle de receta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createRecetaDetalle,
  getAllRecetasDetalle,
  getRecetaDetalleById,
  updateRecetaDetalle,
  deleteRecetaDetalle
};