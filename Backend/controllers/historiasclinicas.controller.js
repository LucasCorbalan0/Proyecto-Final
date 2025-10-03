const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva historia clínica
const createHistoriaClinica = async (req, res) => {
  try {
    const { id_paciente, fecha_apertura, diagnostico_inicial, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO historiasclinicas (id_paciente, fecha_apertura, diagnostico_inicial, observaciones) VALUES (?, ?, ?, ?)',
      [id_paciente, fecha_apertura, diagnostico_inicial, observaciones]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Historia clínica creada exitosamente',
      data: { id_historia_clinica: result.insertId, id_paciente, fecha_apertura, diagnostico_inicial, observaciones }
    });
  } catch (error) {
    console.error('Error al crear historia clínica:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las historias clínicas
const getAllHistoriasClinicas = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM historiasclinicas');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener historias clínicas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una historia clínica por ID
const getHistoriaClinicaById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM historiasclinicas WHERE id_historia_clinica = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Historia clínica no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener historia clínica:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una historia clínica
const updateHistoriaClinica = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_paciente, fecha_apertura, diagnostico_inicial, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE historiasclinicas SET id_paciente = ?, fecha_apertura = ?, diagnostico_inicial = ?, observaciones = ? WHERE id_historia_clinica = ?',
      [id_paciente, fecha_apertura, diagnostico_inicial, observaciones, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Historia clínica no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Historia clínica actualizada exitosamente',
      data: { id_historia_clinica: id, id_paciente, fecha_apertura, diagnostico_inicial, observaciones }
    });
  } catch (error) {
    console.error('Error al actualizar historia clínica:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una historia clínica
const deleteHistoriaClinica = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM historiasclinicas WHERE id_historia_clinica = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Historia clínica no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Historia clínica eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar historia clínica:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createHistoriaClinica,
  getAllHistoriasClinicas,
  getHistoriaClinicaById,
  updateHistoriaClinica,
  deleteHistoriaClinica
};