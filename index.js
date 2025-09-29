// index.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(bodyParser.json());

// MongoDB connection
const mongoURI = 'mongodb://admin:admin@mongo:27017/apacollege?authSource=admin';

// Change to your Mongo URI if needed
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// User schema and model
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email:    { type: String, required: true },
  password: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);

// Default route
app.get('/', (req, res) => {
  res.send('🚀 Hello from Express with MongoDB!');
});

// GET all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    console.log('📤 Users fetched:', users);
    res.json(users);
  } catch (err) {
    console.error('❌ Error fetching users:', err); // log actual error
    res.status(500).json({ error: 'Server error while fetching users' });
  }
});


// POST new user
app.post('/users', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const newUser = new User({ username, email, password });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({ error: 'Server error while creating user' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
