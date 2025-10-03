const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva cama
const createCama = async (req, res) => {
  try {
    const { id_habitacion, numero, estado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO camas (id_habitacion, numero, estado) VALUES (?, ?, ?)',
      [id_habitacion, numero, estado || 'disponible']
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Cama creada exitosamente',
      data: { id_cama: result.insertId, id_habitacion, numero, estado: estado || 'disponible' }
    });
  } catch (error) {
    console.error('Error al crear cama:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las camas
const getAllCamas = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM camas');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener camas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una cama por ID
const getCamaById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM camas WHERE id_cama = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cama no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener cama:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una cama
const updateCama = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_habitacion, numero, estado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE camas SET id_habitacion = ?, numero = ?, estado = ? WHERE id_cama = ?',
      [id_habitacion, numero, estado, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cama no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Cama actualizada exitosamente',
      data: { id_cama: id, id_habitacion, numero, estado }
    });
  } catch (error) {
    console.error('Error al actualizar cama:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una cama
const deleteCama = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM camas WHERE id_cama = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cama no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Cama eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar cama:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createCama,
  getAllCamas,
  getCamaById,
  updateCama,
  deleteCama
};