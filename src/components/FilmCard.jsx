function FilmCard({ film, estFavori, onFavori }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={film.image} className="card-img-top" alt={film.titre} />
      <div className="card-body">
        <h5 className="card-title fs-6 fw-bold">{film.titre}</h5>
        <p className="text-secondary small mb-1">{film.realisateur}</p>
        <p className="small mb-1">{film.annee} · {film.genre}</p>
        <p className="small mb-2">
          <i className="bi bi-star-fill text-warning"></i> {film.note}/10
        </p>
        <button
          className={`btn btn-sm ${estFavori ? "btn-outline-danger" : "btn-outline-secondary"}`}
          onClick={() => onFavori(film.id)}
        >
          <i className={`bi ${estFavori ? "bi-heart-fill" : "bi-heart"}`}></i> Favori
        </button>
      </div>
    </div>
  );
}
export default FilmCard;