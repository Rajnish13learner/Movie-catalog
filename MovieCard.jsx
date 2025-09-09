import React from 'react';
import { FaTrash, FaEdit, FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating }) => {
  const stars = [];
  const fullStars = Math.floor(rating / 2);
  const halfStar = rating % 2 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;

  for (let i = 0; i < fullStars; i++) stars.push(<FaStar key={`full-${i}`} />);
  if (halfStar) stars.push(<FaStarHalfAlt key="half" />);
  for (let i = 0; i < emptyStars; i++) stars.push(<FaRegStar key={`empty-${i}`} />);

  return <div className="flex items-center gap-1 text-yellow-400">{stars}</div>;
};

function MovieCard({ movie, onDelete, onEdit }) {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 duration-300 flex flex-col">
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-2xl font-bold text-white mb-2">{movie.title}</h3>
        <p className="text-slate-400 text-sm mb-4">
          {movie.director} • {movie.release_year}
        </p>
        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={movie.rating} />
          <span className="text-white font-bold">{movie.rating}</span>
        </div>
        <p className="text-slate-400 text-sm flex-grow">{movie.genre}</p>
      </div>
      <div className="bg-slate-700 p-4 flex justify-end gap-4">
        <button
          onClick={() => onEdit(movie)}
          className="text-cyan-400 hover:text-white transition-colors"
        >
          <FaEdit size={20} />
        </button>
        <button
          onClick={() => onDelete(movie.id)}
          className="text-red-500 hover:text-white transition-colors"
        >
          <FaTrash size={20} />
        </button>
      </div>
    </div>
  );
}

export default MovieCard;