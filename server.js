// OKAI.AI — Render.com uchun xavfsiz Backend Server
// GEMINI_API_KEY faqat Render Environment Variables ichida saqlanadi

const express = require('express');
const path = require('path');

const app = express();

// Katta base64 rasm va matn so'rovlarini qabul qilish
app.use(express.json({ limit: '25mb' }));

// Statik fayllarni (index.html, rasmlar va boshqalar) uzatish
app.use(express.static(__dirname));

// AI Chat endpointi
app.post('/api/gemini', async (req, res) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({
                error: { message: "Serverda GEMINI_API_KEY sozlanmagan! Render Environment bo'limiga qo'shing." }
            });
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        return res.status(response.status).json(data);
    } catch (err) {
        return res.status(500).json({ error: { message: err.message || 'Server xatoligi' } });
    }
});

// AI Rasm Generatori (DaVinci) endpointi
app.post('/api/image', async (req, res) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({
                error: { message: "Serverda GEMINI_API_KEY sozlanmagan! Render Environment bo'limiga qo'shing." }
            });
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-image:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        return res.status(response.status).json(data);
    } catch (err) {
        return res.status(500).json({ error: { message: err.message || 'Rasm yaratishda xatolik' } });
    }
});

// SPA fallback: barcha boshqa yo'llarda index.html qaytarish
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`OKAI.AI server http://localhost:${PORT} da ishlamoqda...`);
});