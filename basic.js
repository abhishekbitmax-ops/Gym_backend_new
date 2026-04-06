require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');

const app = express();
const port = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Gym Backend is running');
});

// Mounted Routes
app.use('/api/auth', authRoutes);

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
