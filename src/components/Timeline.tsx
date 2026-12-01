import { Fragment, useState } from 'react';
import { history } from '../data';

type Group = (typeof history)[number]['groups'][number];

/** 업무는 제목만 보여 주고, 마우스를 올리거나 누르면 내용을 펼칩니다. */
function Groups({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState<number | null>(null);

  // 좁은 화면에서는 다시 누르면 접고, 넓은 화면에서는 선택을 유지합니다.
  const select = (i: number) =>
    setOpen((now) => (now === i && window.matchMedia('(max-width: 760px)').matches ? null : i));

  return (
    <div className="groups">
      {groups.map((g, i) => (
        <Fragment key={g.title}>
          <h4>
            <button
              type="button"
              id={`group-${i}`}
              aria-expanded={open === i}
              aria-controls={`group-panel-${i}`}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }}
              onClick={() => select(i)}
            >
              {g.title}
              <i aria-hidden="true" />
            </button>
          </h4>
          <section id={`group-panel-${i}`} className={open === i ? 'open' : undefined} aria-labelledby={`group-${i}`}>
            <ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </Fragment>
      ))}
      {open === null && <p className="groups-hint">제목에 마우스를 올리거나 누르면 내용이 보여요.</p>}
    </div>
  );
}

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
            {h.groups.length > 0 && <Groups groups={h.groups} />}
          </div>
        </li>
      ))}
    </ol>
  );
}
