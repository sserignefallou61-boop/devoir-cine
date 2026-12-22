import { useState } from "react";

const vide = { titre: "", realisateur: "", annee: "", note: "", genre: "", image: "" };

function AjouterFilm({ onAjouter }) {
  const [form, setForm] = useState(vide);

  const modifier = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enregistrer = (e) => {
    e.preventDefault();
    onAjouter({ ...form, annee: Number(form.annee), note: Number(form.note) });
    setForm(vide);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>
        <form className="card card-body shadow-sm" onSubmit={enregistrer}>
          <label className="form-label">Titre *</label>
          <input className="form-control mb-3" name="titre" value={form.titre} onChange={modifier} required />

          <label className="form-label">Réalisateur *</label>
          <input className="form-control mb-3" name="realisateur" value={form.realisateur} onChange={modifier} required />

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input type="number" min="1888" max="2100" className="form-control" name="annee" value={form.annee} onChange={modifier} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input type="number" min="0" max="10" className="form-control" name="note" value={form.note} onChange={modifier} required />
            </div>
          </div>

          <label className="form-label">Genre *</label>
          <select className="form-select mb-3" name="genre" value={form.genre} onChange={modifier} required>
            <option value="">Choisir un genre</option>
            <option>Action</option>
            <option>Comédie</option>
            <option>Drame</option>
            <option>Romance</option>
            <option>Science-fiction</option>
            <option>Thriller</option>
            <option>Animation</option>
          </select>

          <label className="form-label">URL de l'affiche *</label>
          <input type="url" className="form-control mb-4" name="image" placeholder="https://..." value={form.image} onChange={modifier} required />

          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">Enregistrer</button>
            <button className="btn btn-secondary" type="button" onClick={() => setForm(vide)}>Réinitialiser</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AjouterFilm;