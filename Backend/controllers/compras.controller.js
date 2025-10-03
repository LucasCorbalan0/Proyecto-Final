const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva compra
const createCompra = async (req, res) => {
  try {
    const { id_proveedor, fecha, total } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO compras (id_proveedor, fecha, total) VALUES (?, ?, ?)',
      [id_proveedor, fecha, total]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Compra creada exitosamente',
      data: { id_compra: result.insertId, id_proveedor, fecha, total }
    });
  } catch (error) {
    console.error('Error al crear compra:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las compras
const getAllCompras = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM compras');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener compras:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una compra por ID
const getCompraById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM compras WHERE id_compra = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Compra no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener compra:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una compra
const updateCompra = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_proveedor, fecha, total } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE compras SET id_proveedor = ?, fecha = ?, total = ? WHERE id_compra = ?',
      [id_proveedor, fecha, total, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Compra no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Compra actualizada exitosamente',
      data: { id_compra: id, id_proveedor, fecha, total }
    });
  } catch (error) {
    console.error('Error al actualizar compra:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una compra
const deleteCompra = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM compras WHERE id_compra = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Compra no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Compra eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar compra:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createCompra,
  getAllCompras,
  getCompraById,
  updateCompra,
  deleteCompra
};