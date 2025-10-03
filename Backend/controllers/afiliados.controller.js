const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo afiliado
const createAfiliado = async (req, res) => {
  try {
    const { id_paciente, id_obra, numero_afiliado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO afiliados (id_paciente, id_obra, numero_afiliado) VALUES (?, ?, ?)',
      [id_paciente, id_obra, numero_afiliado]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Afiliado creado exitosamente',
      data: { id_afiliado: result.insertId, id_paciente, id_obra, numero_afiliado }
    });
  } catch (error) {
    console.error('Error al crear afiliado:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los afiliados
const getAllAfiliados = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM afiliados');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener afiliados:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un afiliado por ID
const getAfiliadoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM afiliados WHERE id_afiliado = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Afiliado no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener afiliado:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un afiliado
const updateAfiliado = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_paciente, id_obra, numero_afiliado } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE afiliados SET id_paciente = ?, id_obra = ?, numero_afiliado = ? WHERE id_afiliado = ?',
      [id_paciente, id_obra, numero_afiliado, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Afiliado no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Afiliado actualizado exitosamente',
      data: { id_afiliado: id, id_paciente, id_obra, numero_afiliado }
    });
  } catch (error) {
    console.error('Error al actualizar afiliado:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un afiliado
const deleteAfiliado = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM afiliados WHERE id_afiliado = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Afiliado no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Afiliado eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar afiliado:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createAfiliado,
  getAllAfiliados,
  getAfiliadoById,
  updateAfiliado,
  deleteAfiliado
};