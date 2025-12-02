import "./App.css";
import Candies from "./Candies.jsx";
import Navbar from "./components/Navbar.jsx";
import CandyList from "./components/CandyList.jsx";
import Footer from "./components/Footer.jsx";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home.jsx";
import PopularList from "./components/PopularList.jsx";
import TopRated from "./components/TopRated.jsx";


function App() {
  const name = "Your Mom";

  return (
    <>
      <header>
        <h1>Mark's Movie Theatre</h1>
        <p>
          Cinema at its best!
        </p>
      </header>
      <Navbar/>
      
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/popular" element={<PopularList/>} />
          <Route path="/candy" element={<CandyList/>} />
          <Route path="/toprated" element={<TopRated/>} />
        </Routes>
      </main>

      {/* Footer component - Footer.jsx, Footer.css */}
      <Footer/>
    </>
  );
}

export default App;
