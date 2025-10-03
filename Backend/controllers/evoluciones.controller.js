const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear una nueva evolución
const createEvolucion = async (req, res) => {
  try {
    const { id_historia_clinica, fecha, descripcion, id_medico } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO evoluciones (id_historia_clinica, fecha, descripcion, id_medico) VALUES (?, ?, ?, ?)',
      [id_historia_clinica, fecha, descripcion, id_medico]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Evolución creada exitosamente',
      data: { id_evolucion: result.insertId, id_historia_clinica, fecha, descripcion, id_medico }
    });
  } catch (error) {
    console.error('Error al crear evolución:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todas las evoluciones
const getAllEvoluciones = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM evoluciones');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener evoluciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener una evolución por ID
const getEvolucionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM evoluciones WHERE id_evolucion = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Evolución no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener evolución:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar una evolución
const updateEvolucion = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_historia_clinica, fecha, descripcion, id_medico } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE evoluciones SET id_historia_clinica = ?, fecha = ?, descripcion = ?, id_medico = ? WHERE id_evolucion = ?',
      [id_historia_clinica, fecha, descripcion, id_medico, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Evolución no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Evolución actualizada exitosamente',
      data: { id_evolucion: id, id_historia_clinica, fecha, descripcion, id_medico }
    });
  } catch (error) {
    console.error('Error al actualizar evolución:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar una evolución
const deleteEvolucion = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM evoluciones WHERE id_evolucion = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Evolución no encontrada'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Evolución eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar evolución:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createEvolucion,
  getAllEvoluciones,
  getEvolucionById,
  updateEvolucion,
  deleteEvolucion
};