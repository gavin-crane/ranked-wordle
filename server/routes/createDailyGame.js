// routes/words.js
const express = require('express');
const router = express.Router();
const db = require('../db'); // <-- Correct

// const mockAuth = (req, res, next) => {
//   req.user = { id: 1 }; // assume user ID 1 is logged in
//   next();
// };

// router.use(mockAuth);

router.post('/create-daily-game', (req, res) => {
  const userId = req.user.id;
  const today = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"

  try {
    // Check if user already has a daily game
    const existingGameStmt = db.prepare(`
      SELECT udp.id AS udp_id, g.id AS game_id
      FROM user_daily_progress udp
      LEFT JOIN games g ON udp.game_id = g.id
      WHERE udp.user_id = ? AND udp.daily_word_id = (
        SELECT id FROM daily_words WHERE date = ?
      )
    `);
    const existingGame = existingGameStmt.get(userId, today);

    if (existingGame) {
      return res.json({ message: 'Daily game already exists', gameId: existingGame.game_id });
    }

    // Get today's word
    const dailyWordStmt = db.prepare(`SELECT word_id FROM daily_words WHERE date = ?`);
    const dailyWordRow = dailyWordStmt.get(today);
    if (!dailyWordRow) {
      return res.status(400).json({ error: 'No daily word set for today' });
    }

    const wordId = dailyWordRow.word_id;
    const wordStmt = db.prepare(`SELECT word FROM words WHERE id = ?`);
    const wordRow = wordStmt.get(wordId);
    const targetWord = wordRow.word;

    // Create new game
    const insertGameStmt = db.prepare(`
      INSERT INTO games (user_id, game_uuid, target_word)
      VALUES (?, ?, ?)
    `);
    const result = insertGameStmt.run(userId, uuidv4(), targetWord);
    const gameId = result.lastInsertRowid;

    // Create user_daily_progress entry
    const insertUdpStmt = db.prepare(`
      INSERT INTO user_daily_progress (user_id, daily_word_id, game_id)
      VALUES (?, ?, ?)
    `);
    insertUdpStmt.run(userId, dailyWordRow.id, gameId);

    res.json({ message: 'Daily game created', gameId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;