const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo quirófano
const createQuirofano = async (req, res) => {
  try {
    const { numero, estado, equipamiento } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO quirofanos (numero, estado, equipamiento) VALUES (?, ?, ?)',
      [numero, estado, equipamiento]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Quirófano creado exitosamente',
      data: { id_quirofano: result.insertId, numero, estado, equipamiento }
    });
  } catch (error) {
    console.error('Error al crear quirófano:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los quirófanos
const getAllQuirofanos = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM quirofanos');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener quirófanos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un quirófano por ID
const getQuirofanoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM quirofanos WHERE id_quirofano = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Quirófano no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener quirófano:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un quirófano
const updateQuirofano = async (req, res) => {
  try {
    const { id } = req.params;
    const { numero, estado, equipamiento } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE quirofanos SET numero = ?, estado = ?, equipamiento = ? WHERE id_quirofano = ?',
      [numero, estado, equipamiento, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Quirófano no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Quirófano actualizado exitosamente',
      data: { id_quirofano: id, numero, estado, equipamiento }
    });
  } catch (error) {
    console.error('Error al actualizar quirófano:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un quirófano
const deleteQuirofano = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM quirofanos WHERE id_quirofano = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Quirófano no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Quirófano eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar quirófano:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createQuirofano,
  getAllQuirofanos,
  getQuirofanoById,
  updateQuirofano,
  deleteQuirofano
};