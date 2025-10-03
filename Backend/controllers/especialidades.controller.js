const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva especialidad
const createEspecialidad = async (req, res) => {
  try {
    const { nombre } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO especialidades (nombre) VALUES (?)',
      [nombre]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Especialidad creada exitosamente',
      data: { id_especialidad: result.insertId, nombre }
    });
  } catch (error) {
    console.error('Error al crear especialidad:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las especialidades
const getAllEspecialidades = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM especialidades');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener especialidades:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una especialidad por ID
const getEspecialidadById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM especialidades WHERE id_especialidad = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Especialidad no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener especialidad:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una especialidad
const updateEspecialidad = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE especialidades SET nombre = ? WHERE id_especialidad = ?',
      [nombre, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Especialidad no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Especialidad actualizada exitosamente',
      data: { id_especialidad: id, nombre }
    });
  } catch (error) {
    console.error('Error al actualizar especialidad:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una especialidad
const deleteEspecialidad = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM especialidades WHERE id_especialidad = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Especialidad no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Especialidad eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar especialidad:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createEspecialidad,
  getAllEspecialidades,
  getEspecialidadById,
  updateEspecialidad,
  deleteEspecialidad
};