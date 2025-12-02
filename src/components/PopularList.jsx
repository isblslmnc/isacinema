import React, { useState, useEffect } from 'react';
import "./PopularList.css";
import MovieCard from "./MovieCard";

const PopularList = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []); 

  const fetchMovies = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/popular?api_key=73f23586eab831488a2eb7694ec6e102"
    );

    const data = await response.json();
    setMovies(data.results);
  };

  return (
    <div className="popular_grid">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />  
      ))}
    </div>
  );
};

export default PopularList;
