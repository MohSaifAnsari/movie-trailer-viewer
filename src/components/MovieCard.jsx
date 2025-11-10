import React from "react";

function MovieCard({ movie, onClick }) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div
      onClick={onClick}
      className="bg-gray-800 rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
    >
      <img
        src={poster}
        alt={movie.title}
        className="rounded-t-xl w-full h-[400px] object-cover"
      />
      <div className="p-3 text-center">
        <h3 className="text-lg font-semibold truncate">{movie.title}</h3>
      </div>
    </div>
  );
}

export default MovieCard;
