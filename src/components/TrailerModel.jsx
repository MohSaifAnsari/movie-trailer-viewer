import React, { useEffect, useState } from "react";

const READ_ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMTA0M2I5YTc0NjU3ZjU1Yjg3ODhmZDFiYjU5NjFjNyIsIm5iZiI6MTc2MjY5ODgxNC4zNDQsInN1YiI6IjY5MTBhNjNlYzA2NTMyNTU0ZWQyNTc4NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.882e1iNGXRysHXsZ7XaTtf2-4e9R-j4Kc_usSb-4WyI";

function TrailerModel({ movie, onClose }) {
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    const fetchTrailer = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movie.id}/videos`,
          {
            headers: {
              Authorization: `Bearer ${READ_ACCESS_TOKEN}`,
              accept: "application/json",
            },
          }
        );
        const data = await res.json();
        const trailer = data.results.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube"
        );
        setTrailerKey(trailer ? trailer.key : null);
      } catch (error) {
        console.error("Error fetching trailer:", error);
      }
    };

    fetchTrailer();
  }, [movie.id]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-xl overflow-hidden max-w-2xl w-full relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
        >
          ✖
        </button>

        {trailerKey ? (
          <iframe
            className="w-full h-96"
            src={`https://www.youtube.com/embed/${trailerKey}`}
            title={movie.title}
            allowFullScreen
          ></iframe>
        ) : (
          <p className="text-center py-10 text-gray-300">
            No trailer available 😔
          </p>
        )}
      </div>
    </div>
  );
}

export default TrailerModel;
