const express = require('express');
const cors = require('cors');
const { merchants, users, bookings } = require('./data');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/merchants', (req, res) => {
  res.json(merchants);
});

app.post('/api/book', (req, res) => {
  const { userId = 1, merchantId, slot, amount = 500 } = req.body;
  const merchant = merchants.find(m => m.id === merchantId);
  if (!merchant) return res.status(404).json({ error: 'Merchant not found' });
  if (!merchant.slots.includes(slot)) return res.status(400).json({ error: 'Invalid slot' });

  const cashback = Math.round((merchant.cashbackPercent / 100) * amount);
  const booking = { id: bookings.length + 1, userId, merchantId, slot, amount, cashback, createdAt: new Date().toISOString() };
  bookings.push(booking);

  const user = users.find(u => u.id === userId);
  if (user) user.wallet += cashback;

  res.json({ booking, wallet: user ? user.wallet : null });
});

app.post('/api/add-cashback', (req, res) => {
  const { userId = 1, amount } = req.body;
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  if (typeof amount !== 'number' || amount <= 0) return res.status(400).json({ error: 'Invalid amount' });
  user.wallet += amount;
  res.json({ wallet: user.wallet });
});

app.get('/api/users/:id/wallet', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ wallet: user.wallet });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Backend running on port', PORT));