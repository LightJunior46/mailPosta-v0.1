import { Router } from 'express';
const router = Router();

// GET /api/admin/users/pending
router.get('/users/pending', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/admin/users/pending' });
});

// POST /api/admin/users/:id/approve
router.post('/users/:id/approve', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'POST /api/admin/users/:id/approve', id: req.params.id });
});

// DELETE /api/admin/pending/:id  (rechazar registro pendiente)
router.delete('/pending/:id', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'DELETE /api/admin/pending/:id', id: req.params.id });
});

// GET /api/admin/users
router.get('/users', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/admin/users' });
});

// POST /api/admin/users/:id/block
router.post('/users/:id/block', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'POST /api/admin/users/:id/block', id: req.params.id });
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'DELETE /api/admin/users/:id', id: req.params.id });
});

export default router;