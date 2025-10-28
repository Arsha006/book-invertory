require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
const booksRouter = require('./routes/books');
app.use('/api/books', booksRouter);

// Simple health route
app.get('/', (req, res) => res.send({ status: 'ok', message: 'Book Inventory API' }));

// MongoDB connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/book_inventory';

// Start function tries real MongoDB, and falls back to in-memory if available
async function startServer() {
  try {
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000 // 5 second timeout
    });
    console.log('Successfully connected to MongoDB at', mongoUri);
    
    // Test the connection by trying to query
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Available collections:', collections.map(c => c.name).join(', '));
    
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    if (err.name === 'MongoServerSelectionError') {
      console.error('Could not connect to MongoDB server. Please check:');
      console.error('1. MongoDB Atlas IP whitelist');
      console.error('2. Network connectivity');
      console.error('3. Database credentials');
    }
    
    // Attempt in-memory fallback
    try {
      console.log('Attempting to start in-memory MongoDB...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('Connected to in-memory MongoDB for development');
    } catch (memErr) {
      console.error('In-memory MongoDB failed:', memErr.message);
      process.exit(1);
    }
  }

  // Start server after DB connection
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer();
