import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);

  const [savedIds, setSavedIds] = useState([]);

  function toggleSaved(id) {
    setSavedIds(ids => ids.includes(id) ? ids.filter(savedId => savedId !== id) : [...ids, id]);
  }

  let visibleSeries = onlyRunning ? series.filter(show => !show.ended) : series;
  if (sortByYear) {
    visibleSeries = [...visibleSeries].sort((first, second) => first.startYear - second.startYear);
  }

  return (
    <>
      <Header platform={platform} count={series.length} savedCount={savedIds.length} />
      <main className="page">
        <div className="toolbar">
          <button
            className={onlyRunning ? "btn btn--active" : "btn"}
            aria-pressed={onlyRunning}
            onClick={() => setOnlyRunning(active => !active)}
          >
            רק סדרות משודרות
          </button>
          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            aria-pressed={sortByYear}
            onClick={() => setSortByYear(active => !active)}
          >
            מיון לפי שנה
          </button>
        </div>
        <h2 className="page__title">הסדרות ({visibleSeries.length})</h2>
        <SeriesList series={visibleSeries} savedIds={savedIds} onToggleSaved={toggleSaved} />
      </main>
    </>
  );
}

export default App;
