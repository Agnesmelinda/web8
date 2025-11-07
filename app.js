const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/fitnessAppDB')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  age: Number,
  gender: String,
  height_cm: Number,
  weight_kg: Number,
  fitness_goal: String
});

const DietPlan = mongoose.model('DietPlan', userSchema, 'Diet plans');

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'signup.html'));
});

app.post('/signup', async (req, res) => {
  const userData = new DietPlan(req.body);
  await userData.save();

  res.send(`
    <h2>Fitness App Signup Successful!</h2>
    <p><strong>User Details:</strong></p>
    Name: ${req.body.name}<br>
    Email: ${req.body.email}<br>
    Phone: ${req.body.phone}<br>
    Age: ${req.body.age}<br>
    Gender: ${req.body.gender}<br>
    Height: ${req.body.height_cm} cm<br>
    Weight: ${req.body.weight_kg} kg<br>
    Goal: ${req.body.fitness_goal}<br><br>
    <a href="/">Go Back</a>
  `);
});

// Start Server
app.listen(8000, () => console.log('🚀 Server started on http://127.0.0.1:8000'));
