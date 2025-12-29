require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db.js');
const apiRoutes = require('./routes/api.js');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors()); // Allows your React app to talk to this server
app.use(express.json()); // Allows parsing of JSON data

// Use Routes
app.use('/api', apiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Listening for incoming security data...`);
});