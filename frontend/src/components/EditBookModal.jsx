import React, { useEffect, useState } from 'react';

export default function EditBookModal({ show, book, onClose, onSaved, api, showToast }) {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (book) setForm({ ...book });
    else setForm(null);
  }, [book]);

  if (!show || !form) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), stock: Number(form.stock), publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined };
      const res = await api.put(`/api/books/${form._id}`, payload);
      onSaved(res.data);
    } catch (err) {
      console.error(err);
      showToast(err?.response?.data?.error || 'Failed to update', 'danger');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)' }}>
      <div className="modal-dialog" style={{ maxWidth: 700, margin: '8% auto' }}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Book</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body row g-2">
              <div className="col-md-6">
                <label className="form-label">Title</label>
                <input name="title" value={form.title} onChange={handleChange} required className="form-control" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Author</label>
                <input name="author" value={form.author} onChange={handleChange} required className="form-control" />
              </div>
              <div className="col-md-4">
                <label className="form-label">Genre</label>
                <input name="genre" value={form.genre} onChange={handleChange} required className="form-control" />
              </div>
              <div className="col-md-4">
                <label className="form-label">Price</label>
                <input name="price" value={form.price} onChange={handleChange} type="number" step="0.01" required className="form-control" />
              </div>
              <div className="col-md-4">
                <label className="form-label">Stock</label>
                <input name="stock" value={form.stock} onChange={handleChange} type="number" className="form-control" />
              </div>
              <div className="col-md-4">
                <label className="form-label">Year</label>
                <input name="publishedYear" value={form.publishedYear || ''} onChange={handleChange} type="number" className="form-control" />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save changes'}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
