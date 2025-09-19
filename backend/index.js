const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend! Igniting zeal for God.' });
});

// Add sermon routes (below)
const sermonRoutes = require('./routes/sermons');
app.use('/api/sermons', sermonRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});