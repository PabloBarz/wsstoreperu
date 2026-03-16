const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'storeperu'
});

db.connect((err) => {
    if (err) {
        console.error('Error de conexión a la BD:', err.message);
        return;
    }

    console.log('Conectado a la BD storeperu');
});

module.exports = db;