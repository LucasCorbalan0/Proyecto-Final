const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva cirugia
const createCirugia = async (req, res) => {
  try {
    const { id_paciente, id_medico, id_quirofano, fecha, descripcion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO cirugias (id_paciente, id_medico, id_quirofano, fecha, descripcion) VALUES (?, ?, ?, ?, ?)',
      [id_paciente, id_medico, id_quirofano, fecha, descripcion]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Cirugia creada exitosamente',
      data: { id_cirugia: result.insertId, id_paciente, id_medico, id_quirofano, fecha, descripcion }
    });
  } catch (error) {
    console.error('Error al crear cirugia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las cirugias
const getAllCirugias = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM cirugias');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener cirugias:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una cirugia por ID
const getCirugiaById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM cirugias WHERE id_cirugia = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cirugia no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener cirugia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una cirugia
const updateCirugia = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_paciente, id_medico, id_quirofano, fecha, descripcion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE cirugias SET id_paciente = ?, id_medico = ?, id_quirofano = ?, fecha = ?, descripcion = ? WHERE id_cirugia = ?',
      [id_paciente, id_medico, id_quirofano, fecha, descripcion, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cirugia no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Cirugia actualizada exitosamente',
      data: { id_cirugia: id, id_paciente, id_medico, id_quirofano, fecha, descripcion }
    });
  } catch (error) {
    console.error('Error al actualizar cirugia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una cirugia
const deleteCirugia = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM cirugias WHERE id_cirugia = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cirugia no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Cirugia eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar cirugia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createCirugia,
  getAllCirugias,
  getCirugiaById,
  updateCirugia,
  deleteCirugia
};