const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva auditoria
const createAuditoria = async (req, res) => {
  try {
    const { id_usuario, accion, fecha } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO auditorias (id_usuario, accion, fecha) VALUES (?, ?, ?)',
      [id_usuario, accion, fecha || new Date()]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Auditoria creada exitosamente',
      data: { id_auditoria: result.insertId, id_usuario, accion, fecha: fecha || new Date() }
    });
  } catch (error) {
    console.error('Error al crear auditoria:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las auditorias
const getAllAuditorias = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM auditorias');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener auditorias:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una auditoria por ID
const getAuditoriaById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM auditorias WHERE id_auditoria = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Auditoria no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener auditoria:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una auditoria
const updateAuditoria = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_usuario, accion, fecha } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE auditorias SET id_usuario = ?, accion = ?, fecha = ? WHERE id_auditoria = ?',
      [id_usuario, accion, fecha, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Auditoria no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Auditoria actualizada exitosamente',
      data: { id_auditoria: id, id_usuario, accion, fecha }
    });
  } catch (error) {
    console.error('Error al actualizar auditoria:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una auditoria
const deleteAuditoria = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM auditorias WHERE id_auditoria = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Auditoria no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Auditoria eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar auditoria:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createAuditoria,
  getAllAuditorias,
  getAuditoriaById,
  updateAuditoria,
  deleteAuditoria
};