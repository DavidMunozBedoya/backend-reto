import mysql from 'mysql2/promise';
//import 'dotenv/config';

const dbConexion = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT,
});

try {
  await dbConexion.connect();
} catch (error) {
  console.error('Error al conectar a la base de datos:', error);
}

console.log('Conexión a la base de datos establecida'); 
export default dbConexion;