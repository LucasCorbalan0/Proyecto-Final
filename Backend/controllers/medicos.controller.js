const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo médico
const createMedico = async (req, res) => {
  try {
    const { nombre, apellido, id_especialidad, matricula, telefono, email, id_rol_hospital } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO medicos (nombre, apellido, id_especialidad, matricula, telefono, email, id_rol_hospital) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [nombre, apellido, id_especialidad, matricula, telefono, email, id_rol_hospital]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Médico creado exitosamente',
      data: { id_medico: result.insertId, nombre, apellido, id_especialidad, matricula, telefono, email, id_rol_hospital }
    });
  } catch (error) {
    console.error('Error al crear médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los médicos
const getAllMedicos = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM medicos');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener médicos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un médico por ID
const getMedicoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM medicos WHERE id_medico = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Médico no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un médico
const updateMedico = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, id_especialidad, matricula, telefono, email, id_rol_hospital } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE medicos SET nombre = ?, apellido = ?, id_especialidad = ?, matricula = ?, telefono = ?, email = ?, id_rol_hospital = ? WHERE id_medico = ?',
      [nombre, apellido, id_especialidad, matricula, telefono, email, id_rol_hospital, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Médico no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Médico actualizado exitosamente',
      data: { id_medico: id, nombre, apellido, id_especialidad, matricula, telefono, email, id_rol_hospital }
    });
  } catch (error) {
    console.error('Error al actualizar médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un médico
const deleteMedico = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM medicos WHERE id_medico = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Médico no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Médico eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar médico:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createMedico,
  getAllMedicos,
  getMedicoById,
  updateMedico,
  deleteMedico
};