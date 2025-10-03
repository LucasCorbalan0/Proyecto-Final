const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva obra social
const createObraSocial = async (req, res) => {
  try {
    const { nombre, telefono, email, direccion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO obrassociales (nombre, telefono, email, direccion) VALUES (?, ?, ?, ?)',
      [nombre, telefono, email, direccion]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Obra social creada exitosamente',
      data: { id_obra_social: result.insertId, nombre, telefono, email, direccion }
    });
  } catch (error) {
    console.error('Error al crear obra social:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las obras sociales
const getAllObrasSociales = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM obrassociales');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener obras sociales:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una obra social por ID
const getObraSocialById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM obrassociales WHERE id_obra_social = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Obra social no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener obra social:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una obra social
const updateObraSocial = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, telefono, email, direccion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE obrassociales SET nombre = ?, telefono = ?, email = ?, direccion = ? WHERE id_obra_social = ?',
      [nombre, telefono, email, direccion, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Obra social no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Obra social actualizada exitosamente',
      data: { id_obra_social: id, nombre, telefono, email, direccion }
    });
  } catch (error) {
    console.error('Error al actualizar obra social:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una obra social
const deleteObraSocial = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM obrassociales WHERE id_obra_social = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Obra social no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Obra social eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar obra social:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createObraSocial,
  getAllObrasSociales,
  getObraSocialById,
  updateObraSocial,
  deleteObraSocial
};