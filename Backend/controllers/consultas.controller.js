const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva consulta
const createConsulta = async (req, res) => {
  try {
    const { id_turno, id_historia, id_medico, fecha, diagnostico, tratamiento } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO consultas (id_turno, id_historia, id_medico, fecha, diagnostico, tratamiento) VALUES (?, ?, ?, ?, ?, ?)',
      [id_turno, id_historia, id_medico, fecha, diagnostico, tratamiento]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Consulta creada exitosamente',
      data: { id_consulta: result.insertId, id_turno, id_historia, id_medico, fecha, diagnostico, tratamiento }
    });
  } catch (error) {
    console.error('Error al crear consulta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las consultas
const getAllConsultas = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM consultas');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener consultas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una consulta por ID
const getConsultaById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM consultas WHERE id_consulta = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Consulta no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener consulta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una consulta
const updateConsulta = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_turno, id_historia, id_medico, fecha, diagnostico, tratamiento } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE consultas SET id_turno = ?, id_historia = ?, id_medico = ?, fecha = ?, diagnostico = ?, tratamiento = ? WHERE id_consulta = ?',
      [id_turno, id_historia, id_medico, fecha, diagnostico, tratamiento, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Consulta no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Consulta actualizada exitosamente',
      data: { id_consulta: id, id_turno, id_historia, id_medico, fecha, diagnostico, tratamiento }
    });
  } catch (error) {
    console.error('Error al actualizar consulta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una consulta
const deleteConsulta = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM consultas WHERE id_consulta = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Consulta no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Consulta eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar consulta:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createConsulta,
  getAllConsultas,
  getConsultaById,
  updateConsulta,
  deleteConsulta
};