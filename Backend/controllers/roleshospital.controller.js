const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo rol de hospital
const createRolHospital = async (req, res) => {
  try {
    const { nombre_rol, descripcion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO roleshospital (nombre_rol, descripcion) VALUES (?, ?)',
      [nombre_rol, descripcion]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Rol de hospital creado exitosamente',
      data: { id_rol_hospital: result.insertId, nombre_rol, descripcion }
    });
  } catch (error) {
    console.error('Error al crear rol de hospital:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los roles de hospital
const getAllRolesHospital = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM roleshospital');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener roles de hospital:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un rol de hospital por ID
const getRolHospitalById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM roleshospital WHERE id_rol_hospital = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Rol de hospital no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener rol de hospital:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un rol de hospital
const updateRolHospital = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_rol, descripcion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE roleshospital SET nombre_rol = ?, descripcion = ? WHERE id_rol_hospital = ?',
      [nombre_rol, descripcion, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Rol de hospital no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Rol de hospital actualizado exitosamente',
      data: { id_rol_hospital: id, nombre_rol, descripcion }
    });
  } catch (error) {
    console.error('Error al actualizar rol de hospital:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un rol de hospital
const deleteRolHospital = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM roleshospital WHERE id_rol_hospital = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Rol de hospital no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Rol de hospital eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar rol de hospital:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createRolHospital,
  getAllRolesHospital,
  getRolHospitalById,
  updateRolHospital,
  deleteRolHospital
};