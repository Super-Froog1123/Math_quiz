// public/js/result.js
const result = JSON.parse(sessionStorage.getItem('quizResult'));
document.getElementById('score').textContent = result.score;
const feedbackList = document.getElementById('feedback');
result.feedback.forEach(fb => {
  const li = document.createElement('li');
  li.className = `list-group-item ${fb.isCorrect ? 'list-group-item-success' : 'list-group-item-danger'}`;
  li.textContent = `${fb.questionId}: ${fb.isCorrect ? 'Correct' : 'Incorrect'}`;
  feedbackList.appendChild(li);
});