const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo rol de sistema
const createRolSistema = async (req, res) => {
  try {
    const { nombre_rol, descripcion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO rolessistema (nombre_rol, descripcion) VALUES (?, ?)',
      [nombre_rol, descripcion]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Rol de sistema creado exitosamente',
      data: { id_rol_sistema: result.insertId, nombre_rol, descripcion }
    });
  } catch (error) {
    console.error('Error al crear rol de sistema:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los roles de sistema
const getAllRolesSistema = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM rolessistema');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener roles de sistema:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un rol de sistema por ID
const getRolSistemaById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM rolessistema WHERE id_rol_sistema = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Rol de sistema no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener rol de sistema:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un rol de sistema
const updateRolSistema = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_rol, descripcion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE rolessistema SET nombre_rol = ?, descripcion = ? WHERE id_rol_sistema = ?',
      [nombre_rol, descripcion, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Rol de sistema no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Rol de sistema actualizado exitosamente',
      data: { id_rol_sistema: id, nombre_rol, descripcion }
    });
  } catch (error) {
    console.error('Error al actualizar rol de sistema:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un rol de sistema
const deleteRolSistema = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM rolessistema WHERE id_rol_sistema = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Rol de sistema no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Rol de sistema eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar rol de sistema:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createRolSistema,
  getAllRolesSistema,
  getRolSistemaById,
  updateRolSistema,
  deleteRolSistema
};