const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const FILE_PATH = './gameStats.json';

// Read stats from file or return empty object
function readStats() {
  if (!fs.existsSync(FILE_PATH)) return {};
  return JSON.parse(fs.readFileSync(FILE_PATH, 'utf8'));
}

// Write stats to file
function writeStats(stats) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(stats, null, 2));
}

// POST /track -> increment user/game seconds
app.post('/track', (req, res) => {
  const { email, game, seconds } = req.body;
  if (!email || !game || !seconds) return res.status(400).send('Missing fields');

  const stats = readStats();
  stats[email] ??= {};
  stats[email][game] ??= 0;
  stats[email][game] += seconds;

  writeStats(stats);
  res.json({ success: true });
});

// GET /stats -> return all stats
app.get('/stats', (req, res) => {
  res.json(readStats());
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
