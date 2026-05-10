const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db'); // Conexión a MySQL
const path = require('path');

const app = express();

// 1. Configuraciones para procesar datos
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// 2. Servir archivos estáticos (HTML, CSS, JS) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// --- 3. RUTA PARA REGISTRAR USUARIO (POST) ---
app.post('/api/registrar', (req, res) => {
    const { nombre, apellido, email, password } = req.body;
    const query = 'INSERT INTO usuarios (nombre, apellido, email, password) VALUES (?, ?, ?, ?)';
    
    db.query(query, [nombre, apellido, email, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ mensaje: 'Error al registrar usuario' });
        }
        res.json({ mensaje: 'Usuario registrado con éxito' });
    });
});

// --- 4. RUTA PARA INICIAR SESIÓN / LOGIN (POST) ---
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    // Buscamos al usuario en la base de datos
    const query = 'SELECT * FROM usuarios WHERE email = ? AND password = ?';
    
    db.query(query, [email, password], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ mensaje: 'Error en el servidor' });
        }

        if (results.length > 0) {
            const usuario = results[0];
            // Enviamos el rol para que el JS decida si mandarlo a peya.html o administrador.html
            res.json({ 
                mensaje: '¡Bienvenido a PanxoYa!', 
                rol: usuario.rol 
            });
        } else {
            // Si las credenciales no coinciden
            res.status(401).json({ mensaje: 'Correo o contraseña incorrectos' });
        }
    });
});

// 5. Encender el servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`Visita http://localhost:${PORT}/loggin.html para iniciar sesión`);
});