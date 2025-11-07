const express = require('express');
const router = express.Router();
const db = require('../db'); 

router.get('/daily-game-guesses', (req, res) => {
  const userId = req.user.id;
  const today = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"

  try {
    // Get the daily game ID for the user
    const dailyGameStmt = db.prepare(`
      SELECT g.id AS game_id
      FROM user_daily_progress udp
      JOIN daily_words dw ON udp.daily_word_id = dw.id
      JOIN games g ON udp.game_id = g.id
      WHERE udp.user_id = ? AND dw.date = ?
    `);
    const dailyGame = dailyGameStmt.get(userId, today);

    if (!dailyGame) {
      return res.status(404).json({ message: 'No daily game found for today' });
    }

    // Get all guesses for this game
    const guessesStmt = db.prepare(`
      SELECT guess_number, guess_word, result_json, created_at
      FROM guesses
      WHERE game_id = ?
      ORDER BY guess_number ASC
    `);
    const guesses = guessesStmt.all(dailyGame.game_id);

    res.json({ gameId: dailyGame.game_id, guesses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;