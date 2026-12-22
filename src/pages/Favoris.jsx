import FilmList from "../Components/FilmList";

function Favoris({ films, favoris, onFavori }) {
  const filmsFavoris = films.filter((film) => favoris.includes(film.id));

  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      <FilmList films={filmsFavoris} favoris={favoris} onFavori={onFavori} />
    </div>
  );
}
export default Favoris;