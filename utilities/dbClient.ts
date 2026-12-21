import mysql from 'mysql2/promise'
import dotenv from 'dotenv'
dotenv.config()

export async function executeQuery(query: string, params?: any[]): Promise<any> {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: Number(process.env.DB_PORT) || 3306
    });
    const [rows] = await connection.execute(query, params)
    await connection.end();
    return rows
}

/*
async function executeQuery(query: string, params: any[] = []): Promise<any> {
    const pool = await mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: Number(process.env.DB_PORT) || 3306
    });
    const [rows] = await pool.execute(query, params)
    await pool.end();
    return rows
}
*/