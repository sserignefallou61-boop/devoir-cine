import FilmList from "../Components/FilmList";

function Films({ films, favoris, onFavori }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Liste des films</h2>
        <span className="text-secondary">{films.length} film(s)</span>
      </div>
      <FilmList films={films} favoris={favoris} onFavori={onFavori} />
    </div>
  );
}
export default Films;