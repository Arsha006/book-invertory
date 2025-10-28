import React, { useEffect, useState } from 'react';
import api from './api/axiosConfig';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirm from './components/DeleteConfirm';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editBook, setEditBook] = useState(null);
  const [deleteBook, setDeleteBook] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchAuthor, setSearchAuthor] = useState('');
  const [searchGenre, setSearchGenre] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => { fetchBooks(); }, []);
  useEffect(() => {
    // toggle dark mode class on body
    if (darkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
  }, [darkMode]);

  async function fetchBooks() {
    setLoading(true);
    try {
      const res = await api.get('/api/books');
      setBooks(res.data);
    } catch (err) {
      showToast('Error fetching books', 'danger');
    } finally {
      setLoading(false);
    }
  }

  function showToast(message, variant = 'success') {
    setToast({ message, variant });
    setTimeout(() => setToast(null), 3000);
  }

  const handleAdd = (book) => {
    // Prepend newest
    setBooks(prev => [book, ...prev]);
    showToast('Book added', 'success');
  }

  const handleSaveEdit = (updated) => {
    setBooks(prev => prev.map(b => b._id === updated._id ? updated : b));
    setEditBook(null);
    showToast('Book updated', 'success');
  }

  const handleDelete = (id) => {
    setBooks(prev => prev.filter(b => b._id !== id));
    setDeleteBook(null);
    showToast('Book deleted', 'success');
  }

  // derived list with filters
  const filteredBooks = books.filter(b => {
    const authorMatch = searchAuthor.trim() === '' || b.author.toLowerCase().includes(searchAuthor.toLowerCase());
    const genreMatch = searchGenre.trim() === '' || b.genre.toLowerCase().includes(searchGenre.toLowerCase());
    return authorMatch && genreMatch;
  });

  const totalCount = filteredBooks.length;
  const outOfStockCount = filteredBooks.filter(b => Number(b.stock) === 0).length;

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">
          <i className="fas fa-book me-2"></i>
          Book Inventory
        </h1>
        <div>
          <button 
            className="btn btn-outline-secondary me-2" 
            onClick={() => setDarkMode(d => !d)}
          >
            <i className={`fas fa-${darkMode ? 'sun' : 'moon'} me-2`}></i>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button 
            className="btn btn-outline-primary" 
            onClick={fetchBooks}
          >
            <i className="fas fa-sync-alt me-2"></i>
            Refresh
          </button>
        </div>
      </div>

      {toast && (
        <div className={`toast-notification alert alert-${toast.variant}`} role="alert">
          <i className={`fas fa-${toast.variant === 'danger' ? 'exclamation-circle' : 'check-circle'} me-2`}></i>
          {toast.message}
        </div>
      )}

      <AddBookForm onAdd={handleAdd} api={api} showToast={showToast} />

      <div className="search-controls mt-4">
        <div className="row align-items-center">
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text">
                <i className="fas fa-search"></i>
              </span>
              <input 
                className="form-control" 
                placeholder="Filter by author..." 
                value={searchAuthor} 
                onChange={e => setSearchAuthor(e.target.value)}
              />
              <input 
                className="form-control" 
                placeholder="Filter by genre..." 
                value={searchGenre} 
                onChange={e => setSearchGenre(e.target.value)}
              />
              <button 
                className="btn btn-outline-secondary" 
                onClick={() => { setSearchAuthor(''); setSearchGenre(''); }}
                title="Clear filters"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
          <div className="col-md-4 text-end">
            <span className="stats-badge bg-primary me-2" title="Total books">
              <i className="fas fa-book-open me-2"></i>
              {totalCount}
            </span>
            <span className="stats-badge bg-danger" title="Out of stock books">
              <i className="fas fa-exclamation-triangle me-2"></i>
              {outOfStockCount}
            </span>
          </div>
        </div>
      </div>

      <hr />

      <BookList
        books={filteredBooks}
        loading={loading}
        onEdit={(b) => setEditBook(b)}
        onDelete={(b) => setDeleteBook(b)}
      />

      <EditBookModal
        show={!!editBook}
        book={editBook}
        onClose={() => setEditBook(null)}
        onSaved={handleSaveEdit}
        api={api}
        showToast={showToast}
      />

      <DeleteConfirm
        show={!!deleteBook}
        book={deleteBook}
        onClose={() => setDeleteBook(null)}
        onDeleted={handleDelete}
        api={api}
        showToast={showToast}
      />

    </div>
  );
}
