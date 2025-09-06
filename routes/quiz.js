// routes/quiz.js
const express = require('express');
const router = express.Router();
const questions = require('../data/questions');
const { connect } = require('../db/mongoClient');

let collection;

(async () => {
  try {
    const db = await connect();
    collection = db.collection;
  } catch (error) {
    console.error('Failed to connect to MongoDB in routes/quiz.js:', error);
  }
})();

router.get('/', (req, res) => {
  res.render('quiz');
});

router.get('/questions', (req, res) => {
  try {
    const frontendQuestions = questions.map(q => ({
      id: q.id,
      text: q.text,
      options: q.options
    }));
    res.status(200).json(frontendQuestions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/submit', async (req, res) => {
  console.log('Received POST request to /quiz/submit');
  try {
    if (req.session.lastSubmission && Date.now() - req.session.lastSubmission < 5000) {
      return res.status(429).json({ error: 'Too many submissions. Please wait a moment.' });
    }

    if (!collection) {
      throw new Error('Database connection not established');
    }

    const userAnswers = req.body.answers;
    const studentId = req.body.studentId;

    if (!studentId) {
      return res.status(400).json({ error: 'Student ID is required' });
    }

    if (!Array.isArray(userAnswers)) {
      return res.status(400).json({ error: 'Answers must be an array' });
    }
    if (userAnswers.length !== questions.length) {
      return res.status(400).json({ 
        error: `Invalid answers length. Expected ${questions.length}, got ${userAnswers.length}` 
      });
    }
    if (userAnswers.some(answer => answer === null || answer === undefined)) {
      return res.status(400).json({ error: 'All questions must be answered' });
    }

    let score = 0;
    const feedback = questions.map((q, i) => {
      const isCorrect = userAnswers[i] === q.correct;
      if (isCorrect) score++;
      return { questionId: q.id, isCorrect };
    });

    const attempt = {
      id: `attempt_${Date.now()}`, // Use timestamp for unique ID
      timestamp: new Date().toISOString(),
      studentId,
      answers: userAnswers,
      score,
      feedback
    };
    await collection.insertOne(attempt);

    req.session.lastSubmission = Date.now();

    res.status(200).json({ score, feedback });
  } catch (error) {
    console.error('Error submitting quiz attempt:', error);
    res.status(500).json({ error: 'Failed to submit quiz attempt' });
  }
});



module.exports = router;