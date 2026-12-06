import { useState } from "react";
import SeasonList from "./SeasonList.jsx";

function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
  const [saved, setSaved] = useState(false);
  const [showEpisodes, setShowEpisodes] = useState(false);

  return (
    <article className={saved ? "series-card series-card--saved" : "series-card"}>
      <div className="series-card__top">
        <h2 className="series-card__title">{title}</h2>
        <span className={ended ? "badge badge--ended" : "badge badge--running"}>
          {ended ? "הסתיימה" : "משודרת"}
        </span>
      </div>
      <p className="series-card__meta">{genre} · {startYear} · {creator}</p>
      <p className="series-card__meta">
        {seasons.length > 0 ? `${seasons.length} עונות` : "עוד אין עונות"}
      </p>
      {nextYear !== undefined && (
        <p className="series-card__next">עונה חדשה ב־{nextYear}</p>
      )}
      <div className="series-card__actions">
        <button className="btn" aria-pressed={saved} onClick={() => setSaved(value => !value)}>
          {saved ? "★ שמורה" : "☆ לשמור"}
        </button>
        <button
          className="btn"
          aria-expanded={showEpisodes}
          onClick={() => setShowEpisodes(value => !value)}
        >
          {showEpisodes ? "הסתר פרקים" : "הצג פרקים"}
        </button>
      </div>
      {showEpisodes && <SeasonList seasons={seasons} />}
    </article>
  );
}

export default SeriesCard;
