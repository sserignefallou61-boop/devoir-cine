import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Accueil from "./Pages/Accueil";
import Films from "./Pages/Films";
import AjouterFilm from "./Pages/AjouterFilm";
import Favoris from "./Pages/Favoris";

const filmsDepart = [
  { id: 1, titre: "Inception", realisateur: "Christopher Nolan", annee: 2010, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Inception" },
  { id: 2, titre: "Titanic", realisateur: "James Cameron", annee: 1997, genre: "Romance", note: 8, image: "https://placehold.co/300x400?text=Titanic" },
  { id: 3, titre: "Avatar", realisateur: "James Cameron", annee: 2009, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Avatar" },
  { id: 4, titre: "The Dark Knight", realisateur: "Christopher Nolan", annee: 2008, genre: "Action", note: 10, image: "https://placehold.co/300x400?text=Dark+Knight" },
  { id: 5, titre: "Gladiator", realisateur: "Ridley Scott", annee: 2000, genre: "Action", note: 8, image: "https://placehold.co/300x400?text=Gladiator" },
];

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