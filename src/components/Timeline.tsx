import { history } from '../data';

export default function Timeline() {
  return (
    <ol className="timeline">
      {history.map((h) => (
        <li key={h.title} className={h.kind}>
          <p className="period">{h.period}</p>
          <div className="entry">
            <h3>{h.title}</h3>
            <p className="muted">{h.subtitle}</p>
            {h.note && <p className="note">{h.note}</p>}
            {h.groups.length > 0 && (
              <div className="groups">
                {h.groups.map((g) => (
                  <section key={g.title}>
                    <h4>{g.title}</h4>
                    <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  </section>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
