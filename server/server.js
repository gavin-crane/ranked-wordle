const express = require('express');
const cors = require('cors');
// const usersRouter = require('./routes/users');
// const gamesRouter = require('./routes/games');
const wordsRouter = require('./routes/words');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Use routes
// app.use('/users', usersRouter);
// app.use('/products', gamesRouter);
app.use('/words', wordsRouter)


// Root route
app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
