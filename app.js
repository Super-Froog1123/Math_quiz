const express = require('express');
const path = require('path');
const session = require('express-session');
const app = express();

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Session middleware
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 60000 }
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
const indexRouter = require('./routes/index');
const quizRouter = require('./routes/quiz');
const statsRouter = require('./routes/stats');

app.use('/', indexRouter);
app.use('/quiz', quizRouter);
app.use('/stats', statsRouter);

// 404 handler
app.use((req, res, next) => {
  const err = new Error('Not Found');
  err.status = 404;
  next(err);
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error handler triggered:', err.message); // Debug log
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  // If the request expects JSON, return JSON error
  if (req.accepts('json') && !req.accepts('html')) {
    return res.status(err.status || 500).json({ error: err.message });
  }
  // Otherwise, render the error page
  res.status(err.status || 500);
  res.render('error');
});

// Connect to database at startup
const { connect } = require('./db/mongoClient');
(async () => {
  try {
    await connect();
  } catch (error) {
    console.error('Failed to connect to database at startup:', error);
    process.exit(1);
  }
})();

module.exports = app;