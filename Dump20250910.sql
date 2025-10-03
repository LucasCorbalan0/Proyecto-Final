-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: hospitaldb
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `afiliados`
--

DROP TABLE IF EXISTS `afiliados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `afiliados` (
  `id_afiliado` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `id_obra` int NOT NULL,
  `numero_afiliado` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id_afiliado`),
  KEY `fk_afiliado_paciente` (`id_paciente`),
  KEY `fk_afiliado_obra` (`id_obra`),
  CONSTRAINT `fk_afiliado_obra` FOREIGN KEY (`id_obra`) REFERENCES `obrassociales` (`id_obra`),
  CONSTRAINT `fk_afiliado_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `afiliados`
--

LOCK TABLES `afiliados` WRITE;
/*!40000 ALTER TABLE `afiliados` DISABLE KEYS */;
/*!40000 ALTER TABLE `afiliados` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auditorias`
--

DROP TABLE IF EXISTS `auditorias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auditorias` (
  `id_auditoria` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `accion` varchar(200) NOT NULL,
  `fecha` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_auditoria`),
  KEY `fk_auditoria_usuario` (`id_usuario`),
  CONSTRAINT `fk_auditoria_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auditorias`
--

LOCK TABLES `auditorias` WRITE;
/*!40000 ALTER TABLE `auditorias` DISABLE KEYS */;
/*!40000 ALTER TABLE `auditorias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `camas`
--

DROP TABLE IF EXISTS `camas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `camas` (
  `id_cama` int NOT NULL AUTO_INCREMENT,
  `id_habitacion` int NOT NULL,
  `numero` varchar(10) NOT NULL,
  `estado` enum('disponible','ocupada','mantenimiento') DEFAULT 'disponible',
  PRIMARY KEY (`id_cama`),
  KEY `fk_cama_habitacion` (`id_habitacion`),
  CONSTRAINT `fk_cama_habitacion` FOREIGN KEY (`id_habitacion`) REFERENCES `habitaciones` (`id_habitacion`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `camas`
--

LOCK TABLES `camas` WRITE;
/*!40000 ALTER TABLE `camas` DISABLE KEYS */;
/*!40000 ALTER TABLE `camas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cirugias`
--

DROP TABLE IF EXISTS `cirugias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cirugias` (
  `id_cirugia` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `id_medico` int NOT NULL,
  `id_quirofano` int NOT NULL,
  `fecha` date NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id_cirugia`),
  KEY `fk_cirugia_paciente` (`id_paciente`),
  KEY `fk_cirugia_medico` (`id_medico`),
  KEY `fk_cirugia_quirofano` (`id_quirofano`),
  CONSTRAINT `fk_cirugia_medico` FOREIGN KEY (`id_medico`) REFERENCES `medicos` (`id_medico`),
  CONSTRAINT `fk_cirugia_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`),
  CONSTRAINT `fk_cirugia_quirofano` FOREIGN KEY (`id_quirofano`) REFERENCES `quirofanos` (`id_quirofano`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cirugias`
--

LOCK TABLES `cirugias` WRITE;
/*!40000 ALTER TABLE `cirugias` DISABLE KEYS */;
/*!40000 ALTER TABLE `cirugias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `compras`
--

DROP TABLE IF EXISTS `compras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `compras` (
  `id_compra` int NOT NULL AUTO_INCREMENT,
  `id_proveedor` int NOT NULL,
  `fecha` date NOT NULL,
  `total` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id_compra`),
  KEY `fk_compra_proveedor` (`id_proveedor`),
  CONSTRAINT `fk_compra_proveedor` FOREIGN KEY (`id_proveedor`) REFERENCES `proveedores` (`id_proveedor`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `compras`
--

LOCK TABLES `compras` WRITE;
/*!40000 ALTER TABLE `compras` DISABLE KEYS */;
/*!40000 ALTER TABLE `compras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `consultas`
--

DROP TABLE IF EXISTS `consultas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `consultas` (
  `id_consulta` int NOT NULL AUTO_INCREMENT,
  `id_turno` int DEFAULT NULL,
  `id_historia` int NOT NULL,
  `id_medico` int NOT NULL,
  `fecha` date NOT NULL,
  `diagnostico` text,
  `tratamiento` text,
  PRIMARY KEY (`id_consulta`),
  KEY `fk_consulta_turno` (`id_turno`),
  KEY `fk_consulta_historia` (`id_historia`),
  KEY `fk_consulta_medico` (`id_medico`),
  CONSTRAINT `fk_consulta_historia` FOREIGN KEY (`id_historia`) REFERENCES `historiasclinicas` (`id_historia`),
  CONSTRAINT `fk_consulta_medico` FOREIGN KEY (`id_medico`) REFERENCES `medicos` (`id_medico`),
  CONSTRAINT `fk_consulta_turno` FOREIGN KEY (`id_turno`) REFERENCES `turnos` (`id_turno`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `consultas`
--

LOCK TABLES `consultas` WRITE;
/*!40000 ALTER TABLE `consultas` DISABLE KEYS */;
INSERT INTO `consultas` VALUES (1,NULL,1,2,'2023-06-15','Gastritis crónica leve','Omeprazol 20mg por 30 días'),(2,NULL,1,3,'2024-01-20','Hipertensión arterial','Dieta baja en sodio y Enalapril 10mg diario');
/*!40000 ALTER TABLE `consultas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `enfermeros`
--

DROP TABLE IF EXISTS `enfermeros`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `enfermeros` (
  `id_enfermero` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `id_rol_hospital` int NOT NULL,
  PRIMARY KEY (`id_enfermero`),
  KEY `fk_enfermero_rol` (`id_rol_hospital`),
  CONSTRAINT `fk_enfermero_rol` FOREIGN KEY (`id_rol_hospital`) REFERENCES `roleshospital` (`id_rol_hospital`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `enfermeros`
--

LOCK TABLES `enfermeros` WRITE;
/*!40000 ALTER TABLE `enfermeros` DISABLE KEYS */;
/*!40000 ALTER TABLE `enfermeros` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `especialidades`
--

DROP TABLE IF EXISTS `especialidades`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `especialidades` (
  `id_especialidad` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  PRIMARY KEY (`id_especialidad`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `especialidades`
--

LOCK TABLES `especialidades` WRITE;
/*!40000 ALTER TABLE `especialidades` DISABLE KEYS */;
INSERT INTO `especialidades` VALUES (1,'Cardiología'),(2,'Pediatría'),(3,'Neurología'),(4,'Dermatología'),(5,'Ginecología'),(6,'Oncología'),(7,'Endocrinología'),(8,'Psiquiatría'),(9,'Urología'),(10,'Traumatología'),(11,'Oftalmología'),(12,'Otorrinolaringología'),(13,'Neumología'),(14,'Gastroenterología'),(15,'Nefrología'),(16,'Reumatología'),(17,'Hematología'),(18,'Cirugía General'),(19,'Medicina Interna'),(20,'Anestesiología'),(21,'Clínica Médica'),(22,'Clínica Médica');
/*!40000 ALTER TABLE `especialidades` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `estudiosmedicos`
--

DROP TABLE IF EXISTS `estudiosmedicos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `estudiosmedicos` (
  `id_estudio` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `id_medico` int NOT NULL,
  `tipo` enum('laboratorio','radiografia','resonancia','ecografia','otro') NOT NULL,
  `fecha` date NOT NULL,
  `resultado` text,
  PRIMARY KEY (`id_estudio`),
  KEY `fk_estudio_paciente` (`id_paciente`),
  KEY `fk_estudio_medico` (`id_medico`),
  CONSTRAINT `fk_estudio_medico` FOREIGN KEY (`id_medico`) REFERENCES `medicos` (`id_medico`),
  CONSTRAINT `fk_estudio_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `estudiosmedicos`
--

LOCK TABLES `estudiosmedicos` WRITE;
/*!40000 ALTER TABLE `estudiosmedicos` DISABLE KEYS */;
INSERT INTO `estudiosmedicos` VALUES (1,15,3,'laboratorio','2024-03-05','Perfil lipídico con valores normales'),(2,16,61,'laboratorio','2024-09-22','Hemograma completo: valores dentro de rango');
/*!40000 ALTER TABLE `estudiosmedicos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `evoluciones`
--

DROP TABLE IF EXISTS `evoluciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `evoluciones` (
  `id_evolucion` int NOT NULL AUTO_INCREMENT,
  `id_historia` int NOT NULL,
  `fecha` date NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id_evolucion`),
  KEY `fk_evolucion_historia` (`id_historia`),
  CONSTRAINT `fk_evolucion_historia` FOREIGN KEY (`id_historia`) REFERENCES `historiasclinicas` (`id_historia`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `evoluciones`
--

LOCK TABLES `evoluciones` WRITE;
/*!40000 ALTER TABLE `evoluciones` DISABLE KEYS */;
INSERT INTO `evoluciones` VALUES (1,5,'2024-02-10','Paciente presenta dolor abdominal, se recomienda reposo.'),(2,5,'2024-03-05','Se realizaron estudios de laboratorio, resultados normales.'),(3,6,'2024-02-10','Paciente presenta dolor abdominal, se recomienda reposo.');
/*!40000 ALTER TABLE `evoluciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `facturacion`
--

DROP TABLE IF EXISTS `facturacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `facturacion` (
  `id_factura` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `fecha` date NOT NULL,
  `total` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id_factura`),
  KEY `fk_factura_paciente` (`id_paciente`),
  CONSTRAINT `fk_factura_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `facturacion`
--

LOCK TABLES `facturacion` WRITE;
/*!40000 ALTER TABLE `facturacion` DISABLE KEYS */;
INSERT INTO `facturacion` VALUES (1,15,'2024-01-21',3500.00);
/*!40000 ALTER TABLE `facturacion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `habitaciones`
--

DROP TABLE IF EXISTS `habitaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `habitaciones` (
  `id_habitacion` int NOT NULL AUTO_INCREMENT,
  `numero` varchar(10) NOT NULL,
  `tipo` enum('comun','privada','terapia') NOT NULL,
  PRIMARY KEY (`id_habitacion`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `habitaciones`
--

LOCK TABLES `habitaciones` WRITE;
/*!40000 ALTER TABLE `habitaciones` DISABLE KEYS */;
/*!40000 ALTER TABLE `habitaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `historiasclinicas`
--

DROP TABLE IF EXISTS `historiasclinicas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `historiasclinicas` (
  `id_historia` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `fecha_inicio` date NOT NULL,
  `diagnostico` varchar(255) DEFAULT NULL,
  `tratamiento` varchar(255) DEFAULT NULL,
  `observaciones` text,
  PRIMARY KEY (`id_historia`),
  KEY `fk_historia_paciente` (`id_paciente`),
  CONSTRAINT `fk_historia_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `historiasclinicas`
--

LOCK TABLES `historiasclinicas` WRITE;
/*!40000 ALTER TABLE `historiasclinicas` DISABLE KEYS */;
INSERT INTO `historiasclinicas` VALUES (1,9,'2025-08-01','Hipertensión arterial leve','Control con medicación y dieta baja en sodio','Paciente estable, controles cada 3 meses'),(2,9,'2025-08-15','Chequeo anual','Análisis de sangre y control general','Resultados dentro de parámetros normales'),(3,15,'2022-03-10',NULL,NULL,NULL),(5,16,'2024-01-15',NULL,NULL,NULL),(6,16,'2024-01-15',NULL,NULL,NULL);
/*!40000 ALTER TABLE `historiasclinicas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `internaciones`
--

DROP TABLE IF EXISTS `internaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `internaciones` (
  `id_internacion` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `id_cama` int NOT NULL,
  `fecha_ingreso` date NOT NULL,
  `fecha_egreso` date DEFAULT NULL,
  PRIMARY KEY (`id_internacion`),
  KEY `fk_internacion_paciente` (`id_paciente`),
  KEY `fk_internacion_cama` (`id_cama`),
  CONSTRAINT `fk_internacion_cama` FOREIGN KEY (`id_cama`) REFERENCES `camas` (`id_cama`),
  CONSTRAINT `fk_internacion_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `internaciones`
--

LOCK TABLES `internaciones` WRITE;
/*!40000 ALTER TABLE `internaciones` DISABLE KEYS */;
/*!40000 ALTER TABLE `internaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `medicos`
--

DROP TABLE IF EXISTS `medicos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `medicos` (
  `id_medico` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `matricula` varchar(30) NOT NULL,
  `id_especialidad` int NOT NULL,
  PRIMARY KEY (`id_medico`),
  UNIQUE KEY `matricula` (`matricula`),
  KEY `fk_medico_especialidad` (`id_especialidad`),
  CONSTRAINT `fk_medico_especialidad` FOREIGN KEY (`id_especialidad`) REFERENCES `especialidades` (`id_especialidad`)
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `medicos`
--

LOCK TABLES `medicos` WRITE;
/*!40000 ALTER TABLE `medicos` DISABLE KEYS */;
INSERT INTO `medicos` VALUES (1,'Juan','Pérez','MAT001',1),(2,'Ana','García','MAT002',1),(3,'Luis','Rodríguez','MAT003',1),(4,'Carla','Fernández','MAT004',2),(5,'Miguel','López','MAT005',2),(6,'Sofía','Martínez','MAT006',2),(7,'Fernando','Gómez','MAT007',3),(8,'Lucía','Díaz','MAT008',3),(9,'Ricardo','Santos','MAT009',3),(10,'Isabel','Ruiz','MAT010',4),(11,'Diego','Torres','MAT011',4),(12,'Natalia','Vargas','MAT012',4),(13,'Javier','Ramírez','MAT013',5),(14,'Patricia','Silva','MAT014',5),(15,'Andrés','Morales','MAT015',5),(16,'Verónica','Castro','MAT016',6),(17,'Martín','Alonso','MAT017',6),(18,'Camila','Rojas','MAT018',6),(19,'Sergio','Mendoza','MAT019',7),(20,'Gabriela','Ortega','MAT020',7),(21,'Hugo','Navarro','MAT021',7),(22,'Elena','Vega','MAT022',8),(23,'Raúl','Pineda','MAT023',8),(24,'Laura','Cabrera','MAT024',8),(25,'Diego','Cortes','MAT025',9),(26,'Carolina','Flores','MAT026',9),(27,'Pablo','Molina','MAT027',9),(28,'Valeria','Bravo','MAT028',10),(29,'Tomás','Herrera','MAT029',10),(30,'Mariana','Vidal','MAT030',10),(31,'Federico','Domínguez','MAT031',11),(32,'Anais','Cano','MAT032',11),(33,'Gabriel','Luna','MAT033',11),(34,'Clara','Fuentes','MAT034',12),(35,'Hernán','Ramos','MAT035',12),(36,'Jessica','Sánchez','MAT036',12),(37,'Víctor','Paz','MAT037',13),(38,'Sofía','Reyes','MAT038',13),(39,'Mario','Leiva','MAT039',13),(40,'Lorena','Estrada','MAT040',14),(41,'César','Guzmán','MAT041',14),(42,'Julieta','Acevedo','MAT042',14),(43,'Renato','Márquez','MAT043',15),(44,'Elisa','Campos','MAT044',15),(45,'Hernán','Pacheco','MAT045',15),(46,'Adriana','Figueroa','MAT046',16),(47,'Roberto','Salazar','MAT047',16),(48,'Paula','Vargas','MAT048',16),(49,'Andrés','Beltrán','MAT049',17),(50,'Marina','Crespo','MAT050',17),(51,'Joaquín','Valdés','MAT051',17),(52,'Verónica','Saavedra','MAT052',18),(53,'Tomás','Soto','MAT053',18),(54,'Gabriela','Mora','MAT054',18),(55,'Diego','Castillo','MAT055',19),(56,'Natalia','Bravo','MAT056',19),(57,'Luis','Paz','MAT057',19),(58,'Elena','Suárez','MAT058',20),(59,'Ricardo','Méndez','MAT059',20),(60,'Claudia','Ortiz','MAT060',20),(61,'Laura','Gómez','MAT1234',21);
/*!40000 ALTER TABLE `medicos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `obrassociales`
--

DROP TABLE IF EXISTS `obrassociales`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `obrassociales` (
  `id_obra` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  PRIMARY KEY (`id_obra`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `obrassociales`
--

LOCK TABLES `obrassociales` WRITE;
/*!40000 ALTER TABLE `obrassociales` DISABLE KEYS */;
/*!40000 ALTER TABLE `obrassociales` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pacientes`
--

DROP TABLE IF EXISTS `pacientes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pacientes` (
  `id_paciente` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `dni` varchar(20) NOT NULL,
  `fecha_nacimiento` date NOT NULL,
  `direccion` varchar(150) DEFAULT NULL,
  `telefono` varchar(30) DEFAULT NULL,
  `id_usuario` int DEFAULT NULL,
  PRIMARY KEY (`id_paciente`),
  UNIQUE KEY `dni` (`dni`),
  UNIQUE KEY `id_usuario` (`id_usuario`),
  CONSTRAINT `fk_paciente_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pacientes`
--

LOCK TABLES `pacientes` WRITE;
/*!40000 ALTER TABLE `pacientes` DISABLE KEYS */;
INSERT INTO `pacientes` VALUES (1,'Juan','Pérez','12345678','1985-04-12','Av. Mitre 100','3815001111',NULL),(2,'María','González','23456789','1990-07-25','Calle San Martín 250','3815002222',NULL),(3,'Carlos','Ramírez','34567890','1978-11-05','Av. Belgrano 450','3815003333',NULL),(4,'Lucía','Fernández','45678901','2000-02-18','Pasaje Alberdi 89','3815004444',NULL),(5,'Diego','Sosa','56789012','1995-09-30','Calle Rivadavia 300','3815005555',NULL),(6,'sergio','ghezzi','37092583','1991-07-31','callle falsa 123','123123123',NULL),(7,'jonas','carrizo','123456','1991-01-01','callefalsa 123','0303456',NULL),(8,'blas','blas','121212121w','1321-12-12','callefalsa123','1212121212',NULL),(9,'Sergio','Ghezzi','32145678','1985-04-15','Av. Siempre Viva 123, Buenos Aires','1167894560',NULL),(13,'juan','peres','32090909','1991-01-01','calle','381090909',NULL),(14,'juan','perez','23232323','2222-12-12','dqwdasdc','32423423432',NULL),(15,'daniela','villalobo','36839903','1993-02-16','mendoza y padre garizio','3813342404',NULL),(16,'roberto','gomez','1221122312','2022-02-21','adfadfasdf','21',21);
/*!40000 ALTER TABLE `pacientes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pagos`
--

DROP TABLE IF EXISTS `pagos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pagos` (
  `id_pago` int NOT NULL AUTO_INCREMENT,
  `id_factura` int NOT NULL,
  `fecha` date NOT NULL,
  `monto` decimal(10,2) NOT NULL,
  `metodo` enum('efectivo','tarjeta','transferencia','otro') NOT NULL,
  PRIMARY KEY (`id_pago`),
  KEY `fk_pago_factura` (`id_factura`),
  CONSTRAINT `fk_pago_factura` FOREIGN KEY (`id_factura`) REFERENCES `facturacion` (`id_factura`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pagos`
--

LOCK TABLES `pagos` WRITE;
/*!40000 ALTER TABLE `pagos` DISABLE KEYS */;
INSERT INTO `pagos` VALUES (1,1,'2024-01-22',3500.00,'tarjeta');
/*!40000 ALTER TABLE `pagos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permisos`
--

DROP TABLE IF EXISTS `permisos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `permisos` (
  `id_permiso` int NOT NULL AUTO_INCREMENT,
  `id_rol_sistema` int NOT NULL,
  `modulo` varchar(50) NOT NULL,
  `puede_leer` tinyint(1) DEFAULT '1',
  `puede_escribir` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id_permiso`),
  KEY `fk_permiso_rol` (`id_rol_sistema`),
  CONSTRAINT `fk_permiso_rol` FOREIGN KEY (`id_rol_sistema`) REFERENCES `rolessistema` (`id_rol_sistema`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permisos`
--

LOCK TABLES `permisos` WRITE;
/*!40000 ALTER TABLE `permisos` DISABLE KEYS */;
/*!40000 ALTER TABLE `permisos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos` (
  `id_producto` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `tipo` enum('medicamento','insumo') NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id_producto`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (1,'Enalapril 10mg','medicamento','Antihipertensivo'),(2,'Ibuprofeno 400mg','medicamento','Analgésico y antiinflamatorio'),(3,'Omeprazol 20mg','medicamento','Protector gástrico');
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `proveedores`
--

DROP TABLE IF EXISTS `proveedores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `proveedores` (
  `id_proveedor` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `telefono` varchar(30) DEFAULT NULL,
  `direccion` varchar(150) DEFAULT NULL,
  PRIMARY KEY (`id_proveedor`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `proveedores`
--

LOCK TABLES `proveedores` WRITE;
/*!40000 ALTER TABLE `proveedores` DISABLE KEYS */;
/*!40000 ALTER TABLE `proveedores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `quirofanos`
--

DROP TABLE IF EXISTS `quirofanos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `quirofanos` (
  `id_quirofano` int NOT NULL AUTO_INCREMENT,
  `numero` varchar(10) NOT NULL,
  PRIMARY KEY (`id_quirofano`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `quirofanos`
--

LOCK TABLES `quirofanos` WRITE;
/*!40000 ALTER TABLE `quirofanos` DISABLE KEYS */;
/*!40000 ALTER TABLE `quirofanos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recetas`
--

DROP TABLE IF EXISTS `recetas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recetas` (
  `id_receta` int NOT NULL AUTO_INCREMENT,
  `id_paciente` int NOT NULL,
  `id_medico` int NOT NULL,
  `fecha` date NOT NULL,
  `medicamento` varchar(255) DEFAULT NULL,
  `dosis` varchar(100) DEFAULT NULL,
  `indicaciones` text,
  PRIMARY KEY (`id_receta`),
  KEY `fk_receta_paciente` (`id_paciente`),
  KEY `fk_receta_medico` (`id_medico`),
  CONSTRAINT `fk_receta_medico` FOREIGN KEY (`id_medico`) REFERENCES `medicos` (`id_medico`),
  CONSTRAINT `fk_receta_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recetas`
--

LOCK TABLES `recetas` WRITE;
/*!40000 ALTER TABLE `recetas` DISABLE KEYS */;
INSERT INTO `recetas` VALUES (1,15,2,'2024-01-20',NULL,NULL,NULL),(2,16,61,'2024-09-21',NULL,NULL,NULL);
/*!40000 ALTER TABLE `recetas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recetas_detalle`
--

DROP TABLE IF EXISTS `recetas_detalle`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recetas_detalle` (
  `id_receta` int NOT NULL,
  `id_producto` int NOT NULL,
  `dosis` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id_receta`,`id_producto`),
  KEY `fk_receta_detalle_producto` (`id_producto`),
  CONSTRAINT `fk_receta_detalle_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`),
  CONSTRAINT `fk_receta_detalle_receta` FOREIGN KEY (`id_receta`) REFERENCES `recetas` (`id_receta`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recetas_detalle`
--

LOCK TABLES `recetas_detalle` WRITE;
/*!40000 ALTER TABLE `recetas_detalle` DISABLE KEYS */;
INSERT INTO `recetas_detalle` VALUES (1,1,'1 comprimido diario por la mañana'),(2,1,'1 comprimido cada 8 horas por 5 días'),(2,2,'1 comprimido en ayunas por 7 días');
/*!40000 ALTER TABLE `recetas_detalle` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roleshospital`
--

DROP TABLE IF EXISTS `roleshospital`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roleshospital` (
  `id_rol_hospital` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  PRIMARY KEY (`id_rol_hospital`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roleshospital`
--

LOCK TABLES `roleshospital` WRITE;
/*!40000 ALTER TABLE `roleshospital` DISABLE KEYS */;
/*!40000 ALTER TABLE `roleshospital` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rolessistema`
--

DROP TABLE IF EXISTS `rolessistema`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `rolessistema` (
  `id_rol_sistema` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  PRIMARY KEY (`id_rol_sistema`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rolessistema`
--

LOCK TABLES `rolessistema` WRITE;
/*!40000 ALTER TABLE `rolessistema` DISABLE KEYS */;
INSERT INTO `rolessistema` VALUES (1,'Administrador'),(2,'Paciente'),(3,'Medico'),(4,'Enfermero');
/*!40000 ALTER TABLE `rolessistema` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stock`
--

DROP TABLE IF EXISTS `stock`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stock` (
  `id_producto` int NOT NULL,
  `cantidad` int NOT NULL,
  PRIMARY KEY (`id_producto`),
  CONSTRAINT `fk_stock_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stock`
--

LOCK TABLES `stock` WRITE;
/*!40000 ALTER TABLE `stock` DISABLE KEYS */;
/*!40000 ALTER TABLE `stock` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `turnos`
--

DROP TABLE IF EXISTS `turnos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `turnos` (
  `id_turno` int NOT NULL AUTO_INCREMENT,
  `fecha` date NOT NULL,
  `hora` time NOT NULL,
  `id_paciente` int NOT NULL,
  `id_medico` int NOT NULL,
  `estado` enum('pendiente','confirmado','cancelado','atendido') DEFAULT 'pendiente',
  PRIMARY KEY (`id_turno`),
  KEY `fk_turno_paciente` (`id_paciente`),
  KEY `fk_turno_medico` (`id_medico`),
  CONSTRAINT `fk_turno_medico` FOREIGN KEY (`id_medico`) REFERENCES `medicos` (`id_medico`),
  CONSTRAINT `fk_turno_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `pacientes` (`id_paciente`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `turnos`
--

LOCK TABLES `turnos` WRITE;
/*!40000 ALTER TABLE `turnos` DISABLE KEYS */;
INSERT INTO `turnos` VALUES (1,'2025-09-10','10:00:00',9,3,'pendiente'),(2,'2025-09-20','15:30:00',9,7,'confirmado'),(3,'2025-09-12','09:30:00',15,2,'confirmado'),(4,'2025-09-20','11:00:00',15,3,'pendiente'),(5,'2024-09-20','10:30:00',16,61,'cancelado');
/*!40000 ALTER TABLE `turnos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `nombre_usuario` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `id_rol_sistema` int NOT NULL,
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `nombre_usuario` (`nombre_usuario`),
  KEY `fk_usuario_rol` (`id_rol_sistema`),
  CONSTRAINT `fk_usuario_rol` FOREIGN KEY (`id_rol_sistema`) REFERENCES `rolessistema` (`id_rol_sistema`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (3,'admin123','$2b$10$w0Zr5YPyd2KSi5bdCppHKe5WVx8tUGPT78Uq85jaWI3nJr73pb456',2),(4,'jonas123','$2b$10$FErG4WYxVA39p5T.feGWP.rNqd2hVHT5bWiYBAzRHQ8ik/TWTJaiS',2),(5,'blas','$2b$10$uFwabfBmLvCN3xv6qTsOdOSOX2bUSH1jV5baebmcv1neLbPf44Pp.',2),(6,'sghezzi','123456',2),(7,'serghe','$2b$10$tRDqE6frAvtt7xw7CPAqJuJqQregVRamfzCZRGwSZrJJa5VgCbrny',2),(9,'sergheefa','$2b$10$kedDPePY2PbcRHOEynKl9.S7r8iAGhOo/pxuxgon1lomI5guG9pca',2),(11,'asfasfassdfsdf','$2b$10$JPI81Jw79V4gQjft2i0n9eVBmYoNLXWpVs8TiE4m9jlgiV.//we3C',2),(12,'sergioghezzi','$2b$10$mbt/.KdTLJ.xGm2FYcf2BORIgdPwLLbJIPp5MlBwMvOfSEe6fMrUm',2),(13,'juan ','$2b$10$eg1WQKy3Gw9sbSr05rUl3eqzdNZSeb.zaeAmAqLZSH2C5hTlxviFe',2),(14,'juancito','$2b$10$EqaUVXcKDJevvdxSD0PlV.GzFIx8pCfiTPrBqU0EeSXxZzAjuwDIe',2),(15,'daniela','$2b$10$TihaBy6IjH6nqDd6AWWHne3lmmfWf2a4Hxu9B.lorKKnwbn//1b3.',2),(16,'nora','$2b$10$xKJULcYaRobrRxgs1/fJy.eZrO6B3K.hvUwTOK/giPU5WQtaJIKy6',2),(21,'roberto','$2b$10$hXiGg9AUttwYJen0MD5zFOD/Jv6OhFuy2QxJeOlZH71TQ1rSs6H1O',2);
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-10 23:26:03