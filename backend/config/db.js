const mysql = require("mysql2/promise");

console.log("DB CONFIG CHECK:");
console.log("HOST:", process.env.DB_HOST);
console.log("USER:", process.env.DB_USER);
console.log("PASSWORD:", process.env.DB_PASSWORD ? "LOADED" : "NOT LOADED");
console.log("DATABASE:", process.env.DB_NAME);
console.log("PORT:", process.env.DB_PORT);

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306
});

module.exports = pool;