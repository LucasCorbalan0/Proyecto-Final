const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva habitación
const createHabitacion = async (req, res) => {
  try {
    const { numero, tipo, estado, precio_por_dia } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO habitaciones (numero, tipo, estado, precio_por_dia) VALUES (?, ?, ?, ?)',
      [numero, tipo, estado, precio_por_dia]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Habitación creada exitosamente',
      data: { id_habitacion: result.insertId, numero, tipo, estado, precio_por_dia }
    });
  } catch (error) {
    console.error('Error al crear habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las habitaciones
const getAllHabitaciones = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM habitaciones');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener habitaciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una habitación por ID
const getHabitacionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM habitaciones WHERE id_habitacion = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una habitación
const updateHabitacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { numero, tipo, estado, precio_por_dia } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE habitaciones SET numero = ?, tipo = ?, estado = ?, precio_por_dia = ? WHERE id_habitacion = ?',
      [numero, tipo, estado, precio_por_dia, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Habitación actualizada exitosamente',
      data: { id_habitacion: id, numero, tipo, estado, precio_por_dia }
    });
  } catch (error) {
    console.error('Error al actualizar habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una habitación
const deleteHabitacion = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM habitaciones WHERE id_habitacion = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Habitación eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createHabitacion,
  getAllHabitaciones,
  getHabitacionById,
  updateHabitacion,
  deleteHabitacion
};