import FilmCard from "./FilmCard";

function FilmList({ films, favoris, onFavori }) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
      {films.map((film) => (
        <div className="col" key={film.id}>
          <FilmCard film={film} estFavori={favoris.includes(film.id)} onFavori={onFavori} />
        </div>
      ))}
    </div>
  );
}
export default FilmList;