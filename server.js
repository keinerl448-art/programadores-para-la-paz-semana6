const express = require('express');
const app = express();

// Middleware necesario para entender datos en formato JSON
app.use(express.json());

// Ruta 1: Registro de usuarios (Pregunta 6)
app.post('/registro', (req, res) => {
    const nombre = req.body.nombre;
    const mensaje = req.body.mensaje;

    res.json({
        estado: "Datos recibidos",
        nombre: nombre,
        mensaje: mensaje
    });
});

// Ruta 2: Simular un registro comunitario (Pregunta 8)
app.post('/incidencia', (req, res) => {
    const tipo = req.body.tipo;
    const descripcion = req.body.descripcion;

    res.json({
        mensaje: "Incidencia registrada",
        tipo: tipo,
        descripcion: descripcion
    });
});

// Configuración del puerto de escucha
app.listen(3000, () => {
    console.log('Servidor ejecutándose en puerto 3000');
});