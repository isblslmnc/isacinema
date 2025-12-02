import React, { useState, useEffect } from 'react';
import "./TopRated.css";
import MovieCard from "./MovieCard";

const TopRated = () => {
    //state variable
    // do this after fetching the data
    
  const [movies, setMovies] = useState([]);

  useEffect(()=>{
    // this is a custom function that will get the movies from TMDB
    fetchMovies();
  });
  const fetchMovies = async () => {

const response = await fetch(
"https://api.themoviedb.org/3/movie/top_rated?api_key=73f23586eab831488a2eb7694ec6e102"
 );

const data = await response.json();

console.log(data);

setMovies(data.results);

 };

  return (
    <div className="toprated_grid">
        {movies.map((movie) =>(
          //console.log(candy.canImage);
        <MovieCard key={movie.id} movie={movie}/>
        ))}
         
    </div>
  )
}

export default TopRated;
