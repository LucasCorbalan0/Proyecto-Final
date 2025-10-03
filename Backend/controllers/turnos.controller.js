const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo turno
const createTurno = async (req, res) => {
  try {
    const { id_paciente, id_medico, fecha_turno, hora_turno, estado, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO turnos (id_paciente, id_medico, fecha_turno, hora_turno, estado, observaciones) VALUES (?, ?, ?, ?, ?, ?)',
      [id_paciente, id_medico, fecha_turno, hora_turno, estado, observaciones]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Turno creado exitosamente',
      data: { id_turno: result.insertId, id_paciente, id_medico, fecha_turno, hora_turno, estado, observaciones }
    });
  } catch (error) {
    console.error('Error al crear turno:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los turnos
const getAllTurnos = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM turnos');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener turnos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un turno por ID
const getTurnoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM turnos WHERE id_turno = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Turno no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener turno:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un turno
const updateTurno = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_paciente, id_medico, fecha_turno, hora_turno, estado, observaciones } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE turnos SET id_paciente = ?, id_medico = ?, fecha_turno = ?, hora_turno = ?, estado = ?, observaciones = ? WHERE id_turno = ?',
      [id_paciente, id_medico, fecha_turno, hora_turno, estado, observaciones, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Turno no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Turno actualizado exitosamente',
      data: { id_turno: id, id_paciente, id_medico, fecha_turno, hora_turno, estado, observaciones }
    });
  } catch (error) {
    console.error('Error al actualizar turno:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un turno
const deleteTurno = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM turnos WHERE id_turno = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Turno no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Turno eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar turno:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createTurno,
  getAllTurnos,
  getTurnoById,
  updateTurno,
  deleteTurno
};