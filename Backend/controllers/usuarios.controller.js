const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo usuario
const createUsuario = async (req, res) => {
  try {
    const { nombre_usuario, email, password, id_rol_sistema, activo } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO usuarios (nombre_usuario, email, password, id_rol_sistema, activo) VALUES (?, ?, ?, ?, ?)',
      [nombre_usuario, email, password, id_rol_sistema, activo]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Usuario creado exitosamente',
      data: { id_usuario: result.insertId, nombre_usuario, email, id_rol_sistema, activo }
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los usuarios
const getAllUsuarios = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT id_usuario, nombre_usuario, email, id_rol_sistema, activo, fecha_creacion FROM usuarios');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un usuario por ID
const getUsuarioById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT id_usuario, nombre_usuario, email, id_rol_sistema, activo, fecha_creacion FROM usuarios WHERE id_usuario = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un usuario
const updateUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_usuario, email, password, id_rol_sistema, activo } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    let query = 'UPDATE usuarios SET nombre_usuario = ?, email = ?, id_rol_sistema = ?, activo = ?';
    let params = [nombre_usuario, email, id_rol_sistema, activo];
    
    if (password) {
      query += ', password = ?';
      params.push(password);
    }
    
    query += ' WHERE id_usuario = ?';
    params.push(id);
    
    const [result] = await connection.execute(query, params);
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Usuario actualizado exitosamente',
      data: { id_usuario: id, nombre_usuario, email, id_rol_sistema, activo }
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un usuario
const deleteUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM usuarios WHERE id_usuario = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createUsuario,
  getAllUsuarios,
  getUsuarioById,
  updateUsuario,
  deleteUsuario
};