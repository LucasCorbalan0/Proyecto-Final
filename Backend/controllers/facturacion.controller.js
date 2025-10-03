const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva facturación
const createFacturacion = async (req, res) => {
  try {
    const { id_paciente, fecha, monto, descripcion, estado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO facturacion (id_paciente, fecha, monto, descripcion, estado) VALUES (?, ?, ?, ?, ?)',
      [id_paciente, fecha, monto, descripcion, estado]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Facturación creada exitosamente',
      data: { id_factura: result.insertId, id_paciente, fecha, monto, descripcion, estado }
    });
  } catch (error) {
    console.error('Error al crear facturación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las facturaciones
const getAllFacturaciones = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM facturacion');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener facturaciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una facturación por ID
const getFacturacionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM facturacion WHERE id_factura = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Facturación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener facturación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una facturación
const updateFacturacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_paciente, fecha, monto, descripcion, estado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE facturacion SET id_paciente = ?, fecha = ?, monto = ?, descripcion = ?, estado = ? WHERE id_factura = ?',
      [id_paciente, fecha, monto, descripcion, estado, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Facturación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Facturación actualizada exitosamente',
      data: { id_factura: id, id_paciente, fecha, monto, descripcion, estado }
    });
  } catch (error) {
    console.error('Error al actualizar facturación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una facturación
const deleteFacturacion = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM facturacion WHERE id_factura = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Facturación no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Facturación eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar facturación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createFacturacion,
  getAllFacturaciones,
  getFacturacionById,
  updateFacturacion,
  deleteFacturacion
};