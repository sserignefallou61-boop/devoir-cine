import { Link, useLocation } from "react-router-dom";

function Navbar({ nbFavoris }) {
  const { pathname } = useLocation();
  const classe = (chemin) =>
    "nav-link" + (pathname === chemin ? " active text-warning fw-semibold" : "");

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container flex-wrap">
        <Link to="/" className="navbar-brand fw-bold">
          <span className="text-warning">C</span>INÉ+
        </Link>
        <div className="navbar-nav">
          <Link to="/" className={classe("/")}>Accueil</Link>
          <Link to="/films" className={classe("/films")}>Films</Link>
          <Link to="/ajouter" className={classe("/ajouter")}>Ajouter</Link>
          <Link to="/favoris" className={classe("/favoris")}>
            Favoris <span className="badge text-bg-warning">{nbFavoris}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;