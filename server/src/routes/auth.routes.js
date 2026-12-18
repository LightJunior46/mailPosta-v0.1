import { Router } from 'express';
const router = Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
    res.status(501).json({
        ok: false,
        message: 'Endpoint no implementado aún',
        endpoint: 'POST /api/auth/login',
        body_recibido: req.body
    });
});

// POST /api/auth/register
router.post('/register', (req, res) => {
    res.status(501).json({
        ok: false,
        message: 'Endpoint no implementado aún',
        endpoint: 'POST /api/auth/register',
        body_recibido: req.body
    });
});

export default router;