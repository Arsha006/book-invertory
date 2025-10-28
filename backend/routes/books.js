const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const mongoose = require('mongoose');

// POST /api/books -> Create new book
router.post('/', async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;
    console.log('Received book data:', req.body);
    
    // Basic validation
    if (!title || !author || !genre || price === undefined) {
      console.log('Validation failed:', { title, author, genre, price });
      return res.status(400).json({ error: 'title, author, genre and price are required' });
    }

    const book = new Book({ title, author, genre, price, stock, publishedYear });
    console.log('Attempting to save book:', book);
    
    const saved = await book.save();
    console.log('Book saved successfully:', saved);
    return res.status(201).json(saved);
  } catch (err) {
    console.error('Error saving book:', err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    if (err.name === 'MongoError' || err.name === 'MongoServerError') {
      return res.status(503).json({ error: 'Database error. Please try again.' });
    }
    return res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/books -> Get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    return res.json(books);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/books/:id -> Update a book
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

    const updates = req.body;
    const updated = await Book.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Book not found' });
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/books/:id -> Delete a book
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

    const deleted = await Book.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'Book not found' });
    return res.json({ message: 'Book deleted', id: deleted._id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
