const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Tu contraseña de MySQL
    database: 'inemhi' // Nombre exacto que creaste
});

db.connect(err => {
    if (err) throw err;
    console.log('✅ Conectado a la base de datos inemhi');
});

// Endpoint para obtener todos los empleados
app.get('/api/empleados', (req, res) => {
    const sql = "SELECT * FROM empleados ORDER BY nombre ASC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.listen(3000, () => console.log('🚀 API corriendo en http://localhost:3000'));