const express = require('express');
const cors = require('cors');
const path = require("path");
require('dotenv').config({ path: './.env' }); // Ensure .env loads
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(cors());

// Debugging: Check if environment variables are loaded
console.log("MongoDB URL:", process.env.MONGODB_URL ? "✅ Loaded" : "❌ Not Found");
console.log("Server Port:", process.env.PORT || "❌ Not Found");

// Serve static files
app.use('/profileImgs', express.static(path.join(__dirname, 'public/profileImgs')));
app.use('/resume', express.static(path.join(__dirname, 'public/resumes')));
app.use('/offerLetter', express.static(path.join(__dirname, 'public/offerLetter')));

// Database Connection
const connectDB = require('./config/MongoDB');
connectDB();

// Routes
app.use('/user', require('./routes/user.route'));
app.use('/student', require('./routes/student.route'));
app.use('/tpo', require('./routes/tpo.route'));
app.use('/management', require('./routes/management.route'));
app.use('/admin', require('./routes/superuser.route'));
app.use('/company', require('./routes/company.route'));

// Start the server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});