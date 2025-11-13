const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Loads .env variables
const connectDB = require('./db'); // Imports your db.js

// 1. Initialize Express App
const app = express();
const PORT = process.env.PORT || 5000;

// 2. Connect to Database
connectDB(); // Call the function from db.js

// 3. Middlewares
// Allows your React app (on port 5173) to talk to this server (on port 5000)
app.use(cors()); 
// Allows server to read JSON data from requests
app.use(express.json()); 

// 4. Define API Routes
// Any URL starting with /api/orders will be handled by your routes/orders.js file
app.use('/api/orders', require('./routes/orders'));

// 5. Start the Server
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});