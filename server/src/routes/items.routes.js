import { Router } from 'express';
const router = Router();

// POST /api/items/upload
router.post('/upload', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'POST /api/items/upload' });
});

// GET /api/items/:id/download
router.get('/:id/download', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/items/:id/download', id: req.params.id });
});

// DELETE /api/items/:id
router.delete('/:id', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'DELETE /api/items/:id', id: req.params.id });
});

export default router;