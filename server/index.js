const express = require('express');
const app = express();
require('dotenv').config();
require('./Models/db'); // Connect to MongoDB
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');
const AccountRouter = require('./Routes/AccountRouter');
const port = process.env.PORT || 5000

// Middleware
app.use(express.json()); // Built-in JSON parser
app.use(cors());
app.use('/auth', AuthRouter);
app.use('/api/accounts', AccountRouter);

// Test route
app.get('/ping', (req, res) => {
  res.send('pong');
});

// Routes
app.use('/auth', AuthRouter);

// Start server
app.listen(port, () => {
  console.log(`Server is running on  localhost:${port}`);
});
