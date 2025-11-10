import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import TrailerModel from "../components/TrailerModel";
import Navbar from "../components/Navbar";

const API_KEY = "e1043b9a74657f55b8788fd1bb5961c7";

function Home() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`);
  }, []);

  const fetchMovies = async (url) => {
    try {
      setLoading(true);
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    fetchMovies(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        query
      )}`
    );
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar onSearch={handleSearch} />

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-6 text-red-500">
          🎥 {movies.length > 0 ? "Movies" : "No Movies Found"}
        </h2>

        {loading ? (
          <p className="text-center text-gray-400">Loading movies...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => setSelectedMovie(movie)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedMovie && (
        <TrailerModel
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default Home;
