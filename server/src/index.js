import 'dotenv/config';

// Imports basicos de express, cors y los endpoints de la api
import express from 'express';
import cors from 'cors';
import instrucciones_api_dev from './utils/api-dev-endpoints-test.json' with { type: 'json' };

// configuracion de la DB
import { pool, testConnection } from './config/db.js';

// routes de cada endpoint
import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';
import moderatorRoutes from './routes/moderator.routes.js';
import mailRoutes from './routes/mail.routes.js';
import itemsRoutes from './routes/items.routes.js';
import userRoutes from './routes/users.routes.js';
import reportsRoutes from './routes/reports.routes.js';

const app = express();

// * Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ? API para comprobar servidor (Ahora con ping al DB)
app.get('/api/health', async (req, res) => {
    let dbStatus = 'unknown';
    try {
        await pool.query('SELECT 1');
        dbStatus = 'connected';
    } catch {
        dbStatus = 'down';
    }
    res.json({
        status: dbStatus === 'connected' ? 'ok' : 'degraded',
        version: '0.1 Cádiz',
        db: dbStatus
    });
});

// ! SOLO DEV ! Rutas endpoints JSON
app.get('/api', (req, res) => {
    res.json(instrucciones_api_dev);
});

// = Rutas de endpoints

// Logins y Registers
app.use('/api/auth', authRoutes);

// Funciones de usuario basicas
app.use('/api/users', userRoutes);

// Reportes de usuarios
app.use('/api/reports', reportsRoutes);

// Funciones de administrador
app.use('/api/admin', adminRoutes);

// Funciones de moderador
app.use('/api/moderator', moderatorRoutes);

// Funciones para los correos
app.use('/api/mail', mailRoutes);

// Subida y lectura de archivos
app.use('/api/items', itemsRoutes);

// 404
app.use((req, res) => {
    res.status(404).json({
        ok: false,
        message: 'Endpoint no encontrado',
        path: req.originalUrl
    });
});

// Manejador de errores global (4 args)
app.use((err, req, res, next) => {
    console.error('[ERROR]', err);
    res.status(err.status || 500).json({
        ok: false,
        message: err.message || 'Error interno del servidor'
    });
});

// = Apertura del Listener del server

const PORT = process.env.PORT || 3000;

// Probar conexión a la DB al arrancar (solo log, no bloquea)
testConnection();

app.listen(PORT, () => {
    console.log(`mailPosta server escuchando en http://localhost:${PORT}`);
});

/**
 * PARA EL FUTURO:
 * import.meta.dirname
    // o si no:
    import path from 'node:path';
    import { fileURLToPath } from 'node:url';
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
 */