const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo estudio médico
const createEstudioMedico = async (req, res) => {
  try {
    const { id_paciente, tipo_estudio, fecha, resultado, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO estudiosmedicos (id_paciente, tipo_estudio, fecha, resultado, observaciones) VALUES (?, ?, ?, ?, ?)',
      [id_paciente, tipo_estudio, fecha, resultado, observaciones]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Estudio médico creado exitosamente',
      data: { id_estudio: result.insertId, id_paciente, tipo_estudio, fecha, resultado, observaciones }
    });
  } catch (error) {
    console.error('Error al crear estudio médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los estudios médicos
const getAllEstudiosMedicos = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM estudiosmedicos');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener estudios médicos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un estudio médico por ID
const getEstudioMedicoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM estudiosmedicos WHERE id_estudio = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Estudio médico no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener estudio médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un estudio médico
const updateEstudioMedico = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_paciente, tipo_estudio, fecha, resultado, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE estudiosmedicos SET id_paciente = ?, tipo_estudio = ?, fecha = ?, resultado = ?, observaciones = ? WHERE id_estudio = ?',
      [id_paciente, tipo_estudio, fecha, resultado, observaciones, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Estudio médico no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Estudio médico actualizado exitosamente',
      data: { id_estudio: id, id_paciente, tipo_estudio, fecha, resultado, observaciones }
    });
  } catch (error) {
    console.error('Error al actualizar estudio médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un estudio médico
const deleteEstudioMedico = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM estudiosmedicos WHERE id_estudio = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Estudio médico no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Estudio médico eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar estudio médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createEstudioMedico,
  getAllEstudiosMedicos,
  getEstudioMedicoById,
  updateEstudioMedico,
  deleteEstudioMedico
};