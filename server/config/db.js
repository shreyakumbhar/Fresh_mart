require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASS,
    port: process.env.DB_PORT,
    connectionLimit: 10,
});


console.log("👉 DB_HOST value is:", JSON.stringify(process.env.DB_HOST));


const testConnection = async () => {
    try {
        const conn = await pool.getConnection();
        console.log("✅ DB Connection Successful!");
        conn.release();
    } catch (err) {
        console.error("❌ DB Connection Failed:", err.message);
    }
};

testConnection();

module.exports = pool;
