const mysql = require('mysql2');
require('dotenv').config();


const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'user_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


db.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Erro ao conectar com MySQL:', err.message);
    process.exit(1);
  }
  console.log('✅ Conectado ao MySQL com sucesso!');
  connection.release();
});

module.exports = db;
