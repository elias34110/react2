import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series }) {
  return (
    <section className="series-list">
      {series.map(show => (
        <SeriesCard
          key={show.id}
          title={show.title}
          genre={show.genre}
          startYear={show.startYear}
          creator={show.creator.name}
          ended={show.ended}
          nextYear={show.nextSeason?.year}
          seasons={show.seasons}
        />
      ))}
    </section>
  );
}

export default SeriesList;
