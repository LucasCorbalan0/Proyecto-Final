const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo registro de stock
const createStock = async (req, res) => {
  try {
    const { id_producto, cantidad, fecha_actualizacion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO stock (id_producto, cantidad, fecha_actualizacion) VALUES (?, ?, ?)',
      [id_producto, cantidad, fecha_actualizacion]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Registro de stock creado exitosamente',
      data: { id_stock: result.insertId, id_producto, cantidad, fecha_actualizacion }
    });
  } catch (error) {
    console.error('Error al crear registro de stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los registros de stock
const getAllStock = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM stock');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener registros de stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un registro de stock por ID
const getStockById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM stock WHERE id_stock = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Registro de stock no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener registro de stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un registro de stock
const updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_producto, cantidad, fecha_actualizacion } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE stock SET id_producto = ?, cantidad = ?, fecha_actualizacion = ? WHERE id_stock = ?',
      [id_producto, cantidad, fecha_actualizacion, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Registro de stock no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Registro de stock actualizado exitosamente',
      data: { id_stock: id, id_producto, cantidad, fecha_actualizacion }
    });
  } catch (error) {
    console.error('Error al actualizar registro de stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un registro de stock
const deleteStock = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM stock WHERE id_stock = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Registro de stock no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Registro de stock eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar registro de stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createStock,
  getAllStock,
  getStockById,
  updateStock,
  deleteStock
};