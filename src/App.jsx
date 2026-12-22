import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Accueil from "./Pages/Accueil";
import Films from "./Pages/Films";
import AjouterFilm from "./Pages/AjouterFilm";
import Favoris from "./Pages/Favoris";
import filmsDepart from "./data/films";

function App() {
  const [films, setFilms] = useState(filmsDepart);
  const [favoris, setFavoris] = useState([]);

  const ajouterFilm = (film) => {
    setFilms([...films, { ...film, id: Date.now() }]);
  };

  const basculerFavori = (id) => {
    setFavoris(
      favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]
    );
  };

  return (
    <>
      <Navbar nbFavoris={favoris.length} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil nbFilms={films.length} />} />
          <Route path="/films" element={<Films films={films} favoris={favoris} onFavori={basculerFavori} />} />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris films={films} favoris={favoris} onFavori={basculerFavori} />} />
        </Routes>
      </main>
      <footer className="text-center text-secondary small border-top bg-white py-3">
        CINÉ+ — Exercice de pratique React JS
      </footer>
    </>
  );
}
export default App;