const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');  // Import Auth Routes

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas using Mongoose
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected via Mongoose"))
.catch(err => console.error("❌ MongoDB connection error:", err.message));

// Auth API Routes
app.use('/api/auth', authRoutes);

// Test Route
app.get("/", (req, res) => res.send("🚀 Rental API Running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
