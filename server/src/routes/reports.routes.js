import { Router } from 'express';
const router = Router();

// POST /api/reports - reportar un usuario (cualquier autenticado: user, mod o admin)
// Body esperado: { reported_id, reason, description }
router.post('/', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'POST /api/reports', body_recibido: req.body });
});

// GET /api/reports/me - reportes que YO he enviado (opcional pero útil para el cliente)
router.get('/me', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/reports/me' });
});

export default router;