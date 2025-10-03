const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva internación
const createInternacion = async (req, res) => {
  try {
    const { id_paciente, id_habitacion, fecha_ingreso, fecha_egreso, motivo, estado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO internaciones (id_paciente, id_habitacion, fecha_ingreso, fecha_egreso, motivo, estado) VALUES (?, ?, ?, ?, ?, ?)',
      [id_paciente, id_habitacion, fecha_ingreso, fecha_egreso, motivo, estado]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Internación creada exitosamente',
      data: { id_internacion: result.insertId, id_paciente, id_habitacion, fecha_ingreso, fecha_egreso, motivo, estado }
    });
  } catch (error) {
    console.error('Error al crear internación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las internaciones
const getAllInternaciones = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM internaciones');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener internaciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una internación por ID
const getInternacionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM internaciones WHERE id_internacion = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Internación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener internación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una internación
const updateInternacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_paciente, id_habitacion, fecha_ingreso, fecha_egreso, motivo, estado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE internaciones SET id_paciente = ?, id_habitacion = ?, fecha_ingreso = ?, fecha_egreso = ?, motivo = ?, estado = ? WHERE id_internacion = ?',
      [id_paciente, id_habitacion, fecha_ingreso, fecha_egreso, motivo, estado, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Internación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Internación actualizada exitosamente',
      data: { id_internacion: id, id_paciente, id_habitacion, fecha_ingreso, fecha_egreso, motivo, estado }
    });
  } catch (error) {
    console.error('Error al actualizar internación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una internación
const deleteInternacion = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM internaciones WHERE id_internacion = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Internación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Internación eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar internación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createInternacion,
  getAllInternaciones,
  getInternacionById,
  updateInternacion,
  deleteInternacion
};