const mongoose = require('mongoose');
require('dotenv').config({ path: '' }); // Explicitly load .env

// Debugging: Check if MongoDB URL is loaded
console.log("Loaded MongoDB URL:", process.env.MONGODB_URL ? "✅ Loaded" : "❌ Not Found");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit the process with failure
  }
};

module.exports = connectDB;