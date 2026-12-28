import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

export const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'mailposta_db',
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
    console.error('[DB] Error inesperado en cliente idle:', err.message);
});

/**
 * Wrapper de query con logging de duración.
 * @param {string} text
 * @param {Array}  params
 * @returns {Promise<pg.QueryResult>}
 */
export async function query(text, params) {
    const start = Date.now();
    const res = await pool.query(text, params);
    const ms = Date.now() - start;
    console.log(`[DB] ${text.replace(/\s+/g, ' ').slice(0, 80)} (${ms}ms) rows=${res.rowCount}`);
    return res;
}

/**
 * Comprueba la conexión al arrancar el servidor.
 * @returns {Promise<boolean>}
 */
export async function testConnection() {
    try {
        const res = await pool.query('SELECT NOW() AS ahora');
        console.log('[DB] ✔ Conexión OK. Hora del servidor:', res.rows[0].ahora);
        return true;
    } catch (err) {
        console.error('[DB] ✖ Error de conexión:', err.message);
        return false;
    }
}

export async function closePool() {
    await pool.end();
}