import { useState, useEffect } from "react";

const API_KEY = "17758ec8";
const DEFAULT_SEARCH = "Avengers";

const SAMPLE_MOVIES = [
  {
    imdbID: "tt0848228",
    Title: "The Avengers",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTk2NTY3NzI5Nl5BMl5BanBnXkFtZTcwOTYwNTk3Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt4154756",
    Title: "Avengers: Infinity War",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjMxNjY2NjYzNl5BMl5BanBnXkFtZTgwNzY1NzQ3NzM@._V1_SX300.jpg",
  },
  {
    imdbID: "tt4154796",
    Title: "Avengers: Endgame",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTc5OTc0MzYwNF5BMl5BanBnXkFtZTgwODk5OTQ3NzM@._V1_SX300.jpg",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState(SAMPLE_MOVIES);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

 
  const fetchMovies = (term) => {
    const trimmedTerm = term.trim();
    if (trimmedTerm === "") return;

    setLoading(true);
    setQuery(trimmedTerm);

    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${trimmedTerm}`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.Search || []);
        setLoading(false);
      });
  };

  const handleSearch = () => {
    fetchMovies(search);
  };

  const getMovieDetails = (id) => {
    setLoading(true);

    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setSelectedMovie(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMovies(DEFAULT_SEARCH);
  }, []);

  if (selectedMovie) {
    return (
      <div className="container">
        <button className="back-btn" onClick={() => setSelectedMovie(null)}>
          ⬅ Back
        </button>

        {loading ? (
          <h2>Loading...</h2>
        ) : (
          <div className="details-box">
            <img
              src={
                selectedMovie.Poster !== "N/A"
                  ? selectedMovie.Poster
                  : "https://via.placeholder.com/250x350"
              }
              alt=""
            />
            <div>
              <h2>{selectedMovie.Title}</h2>
              <p>{selectedMovie.Plot}</p>
              <p><b>⭐ {selectedMovie.imdbRating}</b></p>
            </div>
          </div>
        )}
      </div>
    );
  }

 
  return (
    <div className="container">
      <h1 className="title"> Moctale</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}

        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p>Loading...</p>}

      <div className="grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="card"
              onClick={() => getMovieDetails(movie.imdbID)}
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/200x300"
                }
                alt=""
              />
              <h3>{movie.Title}</h3>
            </div>
          ))
        ) : (
          !loading && query && <p>No movies found</p>
        )}
      </div>
    </div>
  );
}

export default App;