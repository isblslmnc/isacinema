import React from 'react'
import "./Home.css";

const Home = () => {
  return (
<div className="home_container">
      <h1 className="home_title">Welcome to my Movie App!</h1>

      <p className="home_text">
        This project is part of my Multimedia Production class, where we’re learning how to make interactive websites using React. The main goal is to practice using components, props, state, and connecting to APIs.
      
      </p>

      <p className="home_text">
        I built the pages and reusable parts of the site using React. The movie info you see comes from the TMDB API, which gives real-time data about popular and trending movies. Working with it helped me learn how to use fetch, useState, and useEffect to bring outside data into a React app.
      </p>

      <p className="home_text">
        This homepage gives a quick overview of the project, the class it’s for, and how I used React and APIs to build everything.
      </p>

    
    </div>
  );
};

export default Home;
