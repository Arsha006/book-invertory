import React from 'react';

export default function BookList({ books, loading, onEdit, onDelete }) {
  if (loading) return <div>Loading...</div>;
  if (!books || books.length === 0) return <div>No books yet.</div>;

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Year</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>
                <span className="badge bg-light text-dark">{b.author}</span>
              </td>
              <td>
                <span className="badge bg-info text-dark">{b.genre}</span>
              </td>
              <td>${b.price.toFixed(2)}</td>
              <td>
                <span className={`badge ${b.stock === 0 ? 'bg-danger' : 'bg-success'}`}>
                  {b.stock === 0 ? 'Out of stock' : `${b.stock} in stock`}
                </span>
              </td>
              <td>{b.publishedYear || '-'}</td>
              <td className="text-end">
                <button 
                  className="btn btn-icon btn-outline-secondary me-2" 
                  onClick={() => onEdit(b)}
                  title="Edit book"
                >
                  <i className="fas fa-edit"></i>
                </button>
                <button 
                  className="btn btn-icon btn-outline-danger" 
                  onClick={() => onDelete(b)}
                  title="Delete book"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
