const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// Crear un nuevo paciente
const createPaciente = async (req, res) => {
  try {
    const { nombre, apellido, dni, fecha_nacimiento, telefono, email, direccion, id_obra_social } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'INSERT INTO pacientes (nombre, apellido, dni, fecha_nacimiento, telefono, email, direccion, id_obra_social) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [nombre, apellido, dni, fecha_nacimiento, telefono, email, direccion, id_obra_social]
    );
    
    await connection.end();
    
    res.status(201).json({
      success: true,
      message: 'Paciente creado exitosamente',
      data: { id_paciente: result.insertId, nombre, apellido, dni, fecha_nacimiento, telefono, email, direccion, id_obra_social }
    });
  } catch (error) {
    console.error('Error al crear paciente:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener todos los pacientes
const getAllPacientes = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute('SELECT * FROM pacientes');
    
    await connection.end();
    
    res.status(200).json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al obtener pacientes:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Obtener un paciente por ID
const getPacienteById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT * FROM pacientes WHERE id_paciente = ?',
      [id]
    );
    
    await connection.end();
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Paciente no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener paciente:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar un paciente
const updatePaciente = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, dni, fecha_nacimiento, telefono, email, direccion, id_obra_social } = req.body;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'UPDATE pacientes SET nombre = ?, apellido = ?, dni = ?, fecha_nacimiento = ?, telefono = ?, email = ?, direccion = ?, id_obra_social = ? WHERE id_paciente = ?',
      [nombre, apellido, dni, fecha_nacimiento, telefono, email, direccion, id_obra_social, id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Paciente no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Paciente actualizado exitosamente',
      data: { id_paciente: id, nombre, apellido, dni, fecha_nacimiento, telefono, email, direccion, id_obra_social }
    });
  } catch (error) {
    console.error('Error al actualizar paciente:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Eliminar un paciente
const deletePaciente = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await mysql.createConnection(dbConfig);
    
    const [result] = await connection.execute(
      'DELETE FROM pacientes WHERE id_paciente = ?',
      [id]
    );
    
    await connection.end();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Paciente no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Paciente eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar paciente:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

module.exports = {
  createPaciente,
  getAllPacientes,
  getPacienteById,
  updatePaciente,
  deletePaciente
};