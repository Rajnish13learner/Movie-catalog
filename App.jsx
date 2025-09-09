import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieList from './components/MovieList';
import MovieForm from './components/MovieForm';
import EditModal from './components/EditModal';
import { FaPlus } from 'react-icons/fa';

const API_URL = 'http://localhost:5001/movies';

function App() {
  const [movies, setMovies] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentMovie, setCurrentMovie] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axios.get(API_URL);
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  };

  const handleCreateMovie = async (newMovie) => {
    try {
      const response = await axios.post(API_URL, newMovie);
      setMovies([...movies, response.data]);
      setIsAddModalOpen(false);
    } catch (error) {
      console.error('Error creating movie:', error);
    }
  };

  const handleDeleteMovie = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setMovies(movies.filter((movie) => movie.id !== id));
    } catch (error) {
      console.error('Error deleting movie:', error);
    }
  };

  const handleEditClick = (movie) => {
    setCurrentMovie(movie);
    setIsEditModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsEditModalOpen(false);
    setIsAddModalOpen(false);
    setCurrentMovie(null);
  };

  const handleUpdateMovie = async (id, updatedMovie) => {
    try {
      await axios.put(`${API_URL}/${id}`, updatedMovie);
      setMovies(
        movies.map((movie) => (movie.id === id ? { ...movie, ...updatedMovie } : movie))
      );
      handleCloseModals();
    } catch (error) {
      console.error('Error updating movie:', error);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-slate-800/80 backdrop-blur-lg text-white p-4 shadow-lg sticky top-0 z-40">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">MovieShelf</h1>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-cyan-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-cyan-700 flex items-center gap-2"
          >
            <FaPlus />
            Add Movie
          </button>
        </div>
      </header>
      <main className="container mx-auto p-8">
        <MovieList
          movies={movies}
          onDelete={handleDeleteMovie}
          onEdit={handleEditClick}
        />
      </main>
      
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="bg-slate-800 p-8 rounded-lg shadow-xl w-full max-w-lg border border-slate-700">
            <h2 className="text-3xl font-bold mb-6 text-white">Add a New Movie</h2>
            <MovieForm onMovieAdded={handleCreateMovie} onCancel={handleCloseModals} />
          </div>
        </div>
      )}

      {isEditModalOpen && (
        <EditModal
          movie={currentMovie}
          onUpdate={handleUpdateMovie}
          onClose={handleCloseModals}
        />
      )}
    </div>
  );
}

export default App;