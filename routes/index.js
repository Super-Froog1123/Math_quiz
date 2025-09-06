const express = require('express');
const router = express.Router();
const questions = require('../data/questions.json'); // This line should import questions

// Debug log to confirm questions is loaded
console.log('Loaded questions in routes/index.js:', questions);

router.get('/', (req, res) => {
  res.render('index', { title: 'Math Quiz' });
});

router.post('/submit', async (req, res) => {
  try {
    const userAnswers = req.body.answers;

    if (!Array.isArray(userAnswers) || userAnswers.length !== questions.length) {
      return res.status(400).json({ error: 'Invalid answers format' });
    }

    let score = 0;
    const feedback = questions.map((q, i) => {
      const isCorrect = userAnswers[i] === q.correct;
      if (isCorrect) score++;
      return { questionId: q.id, isCorrect };
    });

    const attempt = {
      id: `attempt_${Date.now()}`,
      timestamp: new Date().toISOString(),
      answers: userAnswers,
      score,
      feedback
    };
    await collection.insertOne(attempt);

    // Store result in session or pass via redirect
    res.redirect(`/result?score=${score}&feedback=${encodeURIComponent(JSON.stringify(feedback))}`);
  } catch (error) {
    console.error('Error submitting quiz attempt:', error);
    res.status(500).json({ error: 'Failed to submit quiz attempt' });
  }
});

router.get('/result', (req, res) => {
  console.log("hrere")
  const score = req.query.score;
  const feedback = req.query.feedback ? JSON.parse(decodeURIComponent(req.query.feedback)) : [];
  const userAnswers = req.query.userAnswers ? JSON.parse(decodeURIComponent(req.query.userAnswers)) : [];

  // Combine question details with feedback and user answers
  const detailedFeedback = feedback.map((fb, i) => ({
    questionId: fb.questionId,
    isCorrect: fb.isCorrect,
    text: questions[i].text, // Error occurs here because questions is undefined
    userAnswer: userAnswers[i],
    correctAnswer: questions[i].correct
  }));

  res.render('result', { score, feedback: detailedFeedback });
});

module.exports = router;