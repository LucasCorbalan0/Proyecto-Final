const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo pago
const createPago = async (req, res) => {
  try {
    const { id_factura, fecha_pago, monto, metodo_pago } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO pagos (id_factura, fecha_pago, monto, metodo_pago) VALUES (?, ?, ?, ?)',
      [id_factura, fecha_pago, monto, metodo_pago]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Pago creado exitosamente',
      data: { id_pago: result.insertId, id_factura, fecha_pago, monto, metodo_pago }
    });
  } catch (error) {
    console.error('Error al crear pago:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los pagos
const getAllPagos = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM pagos');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener pagos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un pago por ID
const getPagoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM pagos WHERE id_pago = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pago no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener pago:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un pago
const updatePago = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_factura, fecha_pago, monto, metodo_pago } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE pagos SET id_factura = ?, fecha_pago = ?, monto = ?, metodo_pago = ? WHERE id_pago = ?',
      [id_factura, fecha_pago, monto, metodo_pago, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pago no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Pago actualizado exitosamente',
      data: { id_pago: id, id_factura, fecha_pago, monto, metodo_pago }
    });
  } catch (error) {
    console.error('Error al actualizar pago:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un pago
const deletePago = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM pagos WHERE id_pago = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pago no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Pago eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar pago:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createPago,
  getAllPagos,
  getPagoById,
  updatePago,
  deletePago
};