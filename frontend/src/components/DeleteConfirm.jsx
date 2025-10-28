import React, { useState } from 'react';

export default function DeleteConfirm({ show, book, onClose, onDeleted, api, showToast }) {
  const [deleting, setDeleting] = useState(false);

  if (!show || !book) return null;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/books/${book._id}`);
      onDeleted(book._id);
    } catch (err) {
      console.error(err);
      showToast(err?.response?.data?.error || 'Failed to delete', 'danger');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)' }}>
      <div className="modal-dialog" style={{ maxWidth: 520, margin: '12% auto' }}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Confirm Delete</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            Are you sure you want to delete <strong>{book.title}</strong> by {book.author}?
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>{deleting ? 'Deleting...' : 'Delete'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
