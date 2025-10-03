const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Importar rutas
const afiliadosRoutes = require('./routes/afiliados.routes');
const auditoriasRoutes = require('./routes/auditorias.routes');
const camasRoutes = require('./routes/camas.routes');
const cirugiasRoutes = require('./routes/cirugias.routes');
const comprasRoutes = require('./routes/compras.routes');
const consultasRoutes = require('./routes/consultas.routes');
const enfermerosRoutes = require('./routes/enfermeros.routes');
const especialidadesRoutes = require('./routes/especialidades.routes');
const estudiosmedicosRoutes = require('./routes/estudiosmedicos.routes');
const evolucionesRoutes = require('./routes/evoluciones.routes');
const facturacionRoutes = require('./routes/facturacion.routes');
const habitacionesRoutes = require('./routes/habitaciones.routes');
const historiasclinicasRoutes = require('./routes/historiasclinicas.routes');
const internacionesRoutes = require('./routes/internaciones.routes');
const medicosRoutes = require('./routes/medicos.routes');
const obrassocialesRoutes = require('./routes/obrassociales.routes');
const pacientesRoutes = require('./routes/pacientes.routes');
const pagosRoutes = require('./routes/pagos.routes');
const permisosRoutes = require('./routes/permisos.routes');
const productosRoutes = require('./routes/productos.routes');
const proveedoresRoutes = require('./routes/proveedores.routes');
const quirofanosRoutes = require('./routes/quirofanos.routes');
const recetasRoutes = require('./routes/recetas.routes');
const recetasDetalleRoutes = require('./routes/recetas_detalle.routes');
const roleshospitalRoutes = require('./routes/roleshospital.routes');
const rolessistemaRoutes = require('./routes/rolessistema.routes');
const stockRoutes = require('./routes/stock.routes');
const turnosRoutes = require('./routes/turnos.routes');
const usuariosRoutes = require('./routes/usuarios.routes');

// Usar rutas
app.use('/api/afiliados', afiliadosRoutes);
app.use('/api/auditorias', auditoriasRoutes);
app.use('/api/camas', camasRoutes);
app.use('/api/cirugias', cirugiasRoutes);
app.use('/api/compras', comprasRoutes);
app.use('/api/consultas', consultasRoutes);
app.use('/api/enfermeros', enfermerosRoutes);
app.use('/api/especialidades', especialidadesRoutes);
app.use('/api/estudiosmedicos', estudiosmedicosRoutes);
app.use('/api/evoluciones', evolucionesRoutes);
app.use('/api/facturacion', facturacionRoutes);
app.use('/api/habitaciones', habitacionesRoutes);
app.use('/api/historiasclinicas', historiasclinicasRoutes);
app.use('/api/internaciones', internacionesRoutes);
app.use('/api/medicos', medicosRoutes);
app.use('/api/obrassociales', obrassocialesRoutes);
app.use('/api/pacientes', pacientesRoutes);
app.use('/api/pagos', pagosRoutes);
app.use('/api/permisos', permisosRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/quirofanos', quirofanosRoutes);
app.use('/api/recetas', recetasRoutes);
app.use('/api/recetas-detalle', recetasDetalleRoutes);
app.use('/api/roles-hospital', roleshospitalRoutes);
app.use('/api/roles-sistema', rolessistemaRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/turnos', turnosRoutes);
app.use('/api/usuarios', usuariosRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  
  res.json({
    message: '🏥 API del Sistema Hospitalario',
    version: '1.0.0',
    servidor: baseUrl,
    documentacion: {
      descripcion: 'API REST completa para gestión hospitalaria',
      operaciones: 'Cada endpoint soporta: GET (listar/obtener), POST (crear), PUT (actualizar), DELETE (eliminar)',
      ejemplos: {
        'Listar todos': 'GET /api/pacientes',
        'Obtener por ID': 'GET /api/pacientes/1',
        'Crear nuevo': 'POST /api/pacientes',
        'Actualizar': 'PUT /api/pacientes/1',
        'Eliminar': 'DELETE /api/pacientes/1'
      }
    },
    endpoints: {
      '👥 Gestión de Personas': {
        afiliados: `${baseUrl}/api/afiliados`,
        pacientes: `${baseUrl}/api/pacientes`,
        medicos: `${baseUrl}/api/medicos`,
        enfermeros: `${baseUrl}/api/enfermeros`,
        usuarios: `${baseUrl}/api/usuarios`
      },
      '🏥 Infraestructura Hospitalaria': {
        habitaciones: `${baseUrl}/api/habitaciones`,
        camas: `${baseUrl}/api/camas`,
        quirofanos: `${baseUrl}/api/quirofanos`
      },
      '⚕️ Atención Médica': {
        consultas: `${baseUrl}/api/consultas`,
        turnos: `${baseUrl}/api/turnos`,
        cirugias: `${baseUrl}/api/cirugias`,
        internaciones: `${baseUrl}/api/internaciones`,
        evoluciones: `${baseUrl}/api/evoluciones`,
        historiasclinicas: `${baseUrl}/api/historiasclinicas`,
        estudiosmedicos: `${baseUrl}/api/estudiosmedicos`
      },
      '💊 Farmacia y Medicamentos': {
        recetas: `${baseUrl}/api/recetas`,
        'recetas-detalle': `${baseUrl}/api/recetas-detalle`,
        productos: `${baseUrl}/api/productos`,
        stock: `${baseUrl}/api/stock`
      },
      '💰 Gestión Financiera': {
        facturacion: `${baseUrl}/api/facturacion`,
        pagos: `${baseUrl}/api/pagos`,
        obrassociales: `${baseUrl}/api/obrassociales`
      },
      '📦 Compras y Proveedores': {
        compras: `${baseUrl}/api/compras`,
        proveedores: `${baseUrl}/api/proveedores`
      },
      '🔐 Seguridad y Administración': {
        'roles-sistema': `${baseUrl}/api/roles-sistema`,
        'roles-hospital': `${baseUrl}/api/roles-hospital`,
        permisos: `${baseUrl}/api/permisos`,
        auditorias: `${baseUrl}/api/auditorias`
      },
      '🏥 Especialidades': {
        especialidades: `${baseUrl}/api/especialidades`
      }
    },
    estadisticas: {
      'Total de endpoints': 29,
      'Operaciones por endpoint': 5,
      'Total de operaciones disponibles': 145
    }
  });
});


// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('¡Algo salió mal!');
});

// Puerto del servidor
const PORT = process.env.PORT || 8000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});