const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo enfermero
const createEnfermero = async (req, res) => {
  try {
    const { nombre, apellido, id_rol_hospital } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO enfermeros (nombre, apellido, id_rol_hospital) VALUES (?, ?, ?)',
      [nombre, apellido, id_rol_hospital]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Enfermero creado exitosamente',
      data: { id_enfermero: result.insertId, nombre, apellido, id_rol_hospital }
    });
  } catch (error) {
    console.error('Error al crear enfermero:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los enfermeros
const getAllEnfermeros = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM enfermeros');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener enfermeros:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un enfermero por ID
const getEnfermeroById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM enfermeros WHERE id_enfermero = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Enfermero no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener enfermero:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un enfermero
const updateEnfermero = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, id_rol_hospital } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE enfermeros SET nombre = ?, apellido = ?, id_rol_hospital = ? WHERE id_enfermero = ?',
      [nombre, apellido, id_rol_hospital, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Enfermero no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Enfermero actualizado exitosamente',
      data: { id_enfermero: id, nombre, apellido, id_rol_hospital }
    });
  } catch (error) {
    console.error('Error al actualizar enfermero:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un enfermero
const deleteEnfermero = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM enfermeros WHERE id_enfermero = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Enfermero no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Enfermero eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar enfermero:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createEnfermero,
  getAllEnfermeros,
  getEnfermeroById,
  updateEnfermero,
  deleteEnfermero
};