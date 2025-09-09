import React, { useState } from 'react';

function MovieForm({ onMovieAdded, onCancel }) {
  const [movie, setMovie] = useState({
    title: '',
    director: '',
    release_year: '',
    rating: '',
    genre: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onMovieAdded(movie);
    setMovie({ title: '', director: '', release_year: '', rating: '', genre: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="title"
          value={movie.title}
          onChange={handleChange}
          placeholder="Title"
          className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          required
        />
        <input
          type="text"
          name="director"
          value={movie.director}
          onChange={handleChange}
          placeholder="Director"
          className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          required
        />
        <input
          type="text"
          name="genre"
          value={movie.genre}
          onChange={handleChange}
          placeholder="Genre"
          className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <input
          type="number"
          name="release_year"
          value={movie.release_year}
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
          value={movie.rating}
          onChange={handleChange}
          placeholder="Rating (0-10)"
          className="p-3 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>
      <div className="flex justify-end gap-4 mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-700 font-semibold"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-cyan-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700 font-semibold"
        >
          Add Movie
        </button>
      </div>
    </form>
  );
}

export default MovieForm;