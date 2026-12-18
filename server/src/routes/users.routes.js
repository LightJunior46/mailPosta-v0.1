import { Router } from 'express';
const router = Router();

// GET /api/users/me - perfil propio (devuelve también estado: pending/active/blocked)
router.get('/me', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/users/me' });
});

// PATCH /api/users/me - actualizar perfil (nickname, avatar_url, etc.)
router.patch('/me', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'PATCH /api/users/me', body_recibido: req.body });
});

// PATCH /api/users/me/password - cambiar contraseña (pide password_actual + password_nueva)
router.patch('/me/password', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'PATCH /api/users/me/password' });
});

// GET /api/users/search?q=xxx - buscar usuarios (autocompletar destinatarios, reportar, etc.)
router.get('/search', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/users/search', query: req.query });
});

// GET /api/users/:id - perfil público de otro usuario (nickname, avatar, rol; sin datos sensibles)
router.get('/:id', (req, res) => {
    res.status(501).json({ ok: false, message: 'No implementado', endpoint: 'GET /api/users/:id', id: req.params.id });
});

export default router;