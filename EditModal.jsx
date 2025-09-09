import React, { useState, useEffect } from 'react';

function EditModal({ movie, onUpdate, onClose }) {
  const [formData, setFormData] = useState({ ...movie });

  useEffect(() => {
    setFormData({ ...movie });
  }, [movie]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(movie.id, formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-slate-800 p-8 rounded-lg shadow-xl w-full max-w-lg border border-slate-700">
        <h2 className="text-3xl font-bold mb-6 text-white">Edit Movie</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <input
              type="text"
              name="director"
              value={formData.director}
              onChange={handleChange}
              placeholder="Director"
              className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <input
              type="text"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              placeholder="Genre"
              className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <input
              type="number"
              name="release_year"
              value={formData.release_year}
              onChange={handleChange}
              placeholder="Release Year"
              className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <input
              type="number"
              name="rating"
              step="0.1"
              max="10"
              min="0"
              value={formData.rating}
              onChange={handleChange}
              placeholder="Rating (0-10)"
              className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-700 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-cyan-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700 font-semibold"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModal;