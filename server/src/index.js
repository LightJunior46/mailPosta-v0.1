require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', version: '0.1 Cádiz' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`mailPosta server escuchando en http://localhost:${PORT}`);
});