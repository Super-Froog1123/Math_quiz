const express = require('express');
const router = express.Router();
const { connect } = require('../db/mongoClient');

let collection;

(async () => {
  const db = await connect();
  collection = db.collection;
})();

// Route to render the stats page
router.get('/', async (req, res) => {
  try {
    const attempts = await collection.find({}).toArray();
    res.render('stats', { attempts });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).render('error', { message: 'Failed to load stats', error });
  }
});

router.get('/stats/data', async (req, res) => {
  try {
    const attempts = await collection.find({}).toArray();

    const totalAttempts = attempts.length;
    const attemptsPerDay = {};
    let correctAnswers = 0, wrongAnswers = 0;

    attempts.forEach(attempt => {
      const date = attempt.timestamp.split('T')[0];
      attemptsPerDay[date] = (attemptsPerDay[date] || 0) + 1;
      attempt.feedback.forEach(fb => {
        fb.isCorrect ? correctAnswers++ : wrongAnswers++;
      });
    });

    res.status(200).json({ totalAttempts, attemptsPerDay, correctAnswers, wrongAnswers });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;