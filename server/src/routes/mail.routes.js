import { Router } from 'express';
const router = Router();

// POST /api/mail/send
router.post('/send', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'POST /api/mail/send', body_recibido: req.body });
});

// GET /api/mail/inbox?folder=all&page=1&limit=20
router.get('/inbox', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/mail/inbox', query: req.query });
});

// GET /api/mail/sent
router.get('/sent', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/mail/sent', query: req.query });
});

// GET /api/mail/:id
router.get('/:id', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/mail/:id', id: req.params.id });
});

// PATCH /api/mail/:id
router.patch('/:id', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'PATCH /api/mail/:id', id: req.params.id, body_recibido: req.body });
});

// DELETE /api/mail/:id
router.delete('/:id', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'DELETE /api/mail/:id', id: req.params.id });
});

export default router;