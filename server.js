const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Serve static files (so you can open http://localhost:3000/product.html)
app.use(express.static(__dirname));

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

if (!BOT_TOKEN || !CHAT_ID) {
  console.warn('Warning: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set in environment. Add them to .env');
}

app.post('/send-order', async (req, res) => {
  try {
    const { phone, items, total } = req.body;
    console.log('Incoming order:', { phone, items, total });
    if (!phone) return res.status(400).json({ error: 'Phone required' });

    const lines = [];
    lines.push(`Новый заказ от ${phone}`);
    lines.push('--------------');
    if (items && items.length) {
      items.forEach(it => {
        lines.push(`${it.name} — ${it.qty} x ${it.price} = ${it.qty * it.price}`);
      });
    }
    lines.push('--------------');
    lines.push(`Итого: ${total}`);

    const text = encodeURIComponent(lines.join('\n'));

    const token = BOT_TOKEN;
    const chatId = CHAT_ID;
    if (!token || !chatId) return res.status(500).json({ error: 'Server not configured with Telegram token/chat id' });

    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${text}`;
    const resp = await fetch(url);
    const data = await resp.json();
    if (!data.ok) {
      return res.status(500).json({ error: 'Telegram API error', details: data });
    }

    res.json({ ok: true, result: data.result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Order webhook server listening on port ${PORT}`);
});
