// Simple Tic-Tac-Toe game logic in JavaScript
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

app.get('/api', (req, res) => {
  res.json({ message: 'Tic-Tac-Toe API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
