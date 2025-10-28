import React, { useState } from 'react';

export default function AddBookForm({ onAdd, api, showToast }) {
  const [form, setForm] = useState({ title: '', author: '', genre: '', price: '', stock: 0, publishedYear: '' });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), stock: Number(form.stock), publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined };
      const res = await api.post('/api/books', payload);
      onAdd(res.data);
      setForm({ title: '', author: '', genre: '', price: '', stock: 0, publishedYear: '' });
    } catch (err) {
      console.error(err);
      showToast(err?.response?.data?.error || 'Failed to add book', 'danger');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="row g-3 align-items-end bg-light p-3 rounded">
      <div className="col-md-3">
        <label className="form-label">
          <i className="fas fa-book me-2"></i>Title
        </label>
        <input 
          name="title" 
          value={form.title} 
          onChange={handleChange} 
          required 
          className="form-control"
          placeholder="Book title"
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">
          <i className="fas fa-user me-2"></i>Author
        </label>
        <input 
          name="author" 
          value={form.author} 
          onChange={handleChange} 
          required 
          className="form-control"
          placeholder="Author name"
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">
          <i className="fas fa-tags me-2"></i>Genre
        </label>
        <input 
          name="genre" 
          value={form.genre} 
          onChange={handleChange} 
          required 
          className="form-control"
          placeholder="Book genre"
        />
      </div>
      <div className="col-md-1">
        <label className="form-label">
          <i className="fas fa-dollar-sign me-2"></i>Price
        </label>
        <input 
          name="price" 
          value={form.price} 
          onChange={handleChange} 
          type="number" 
          step="0.01" 
          min="0"
          required 
          className="form-control"
          placeholder="0.00"
        />
      </div>
      <div className="col-md-1">
        <label className="form-label">
          <i className="fas fa-box me-2"></i>Stock
        </label>
        <input 
          name="stock" 
          value={form.stock} 
          onChange={handleChange} 
          type="number"
          min="0"
          className="form-control"
          placeholder="0"
        />
      </div>
      <div className="col-md-1">
        <label className="form-label">
          <i className="fas fa-calendar me-2"></i>Year
        </label>
        <input 
          name="publishedYear" 
          value={form.publishedYear} 
          onChange={handleChange} 
          type="number"
          min="1900"
          max={new Date().getFullYear()}
          className="form-control"
          placeholder="YYYY"
        />
      </div>
      <div className="col-md-2 d-grid">
        <button 
          className="btn btn-primary" 
          disabled={saving} 
          type="submit"
        >
          {saving ? (
            <>
              <i className="fas fa-spinner fa-spin me-2"></i>
              Saving...
            </>
          ) : (
            <>
              <i className="fas fa-plus me-2"></i>
              Add Book
            </>
          )}
        </button>
      </div>
    </form>
  );
}
