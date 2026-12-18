import { Router } from 'express';
const router = Router();

// GET /api/moderator/users
router.get('/users', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/moderator/users' });
});

// POST /api/moderator/users/:id/block
router.post('/users/:id/block', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'POST /api/moderator/users/:id/block', id: req.params.id });
});

// GET /api/moderator/reports
router.get('/reports', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/moderator/reports' });
});

export default router;