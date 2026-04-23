const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB = path.join(__dirname, 'bookings.json');

app.use(cors());
app.use(express.json());

function readDB() {
  if (!fs.existsSync(DB)) fs.writeFileSync(DB, '[]');
  return JSON.parse(fs.readFileSync(DB, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB, JSON.stringify(data, null, 2));
}

app.get('/bookings', (req, res) => {
  res.json(readDB());
});

app.post('/bookings', (req, res) => {
  const data = readDB();
  const booking = {
    id: Date.now(),
    createdAt: new Date().toISOString(),
    ...req.body
  };
  data.push(booking);
  writeDB(data);
  res.json({ success: true, booking });
});

app.delete('/bookings/:id', (req, res) => {
  const id = Number(req.params.id);
  const data = readDB().filter(item => item.id !== id);
  writeDB(data);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Technik24 backend działa: http://localhost:${PORT}`);
});
