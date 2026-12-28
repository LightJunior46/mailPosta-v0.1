import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import instrucciones_api_dev from './utils/api-dev-endpoints-test.json' with { type: 'json' };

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

// ? API para comprobar servidor
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', version: '0.1 Cádiz' });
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

app.use((req, res) => {
    res.status(404).json({
        ok: false,
        message: 'Endpoint no encontrado',
        path: req.originalUrl
    });
});

const PORT = process.env.PORT || 3000;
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