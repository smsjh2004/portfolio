import { useRef, useState } from 'react';
import { projects } from '../data';

/** 좌우로 넘기는 작업 갤러리: 버튼, 점, 방향키, 터치 밀기를 지원합니다. */
export default function Gallery() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const go = (next: number) => {
    const el = track.current!;
    const i = Math.max(0, Math.min(projects.length - 1, next));
    const slide = el.children[i] as HTMLElement;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: 'smooth' });
    setIndex(i);
  };

  // 손으로 밀었을 때 가운데에 가장 가까운 작품을 현재 위치로 표시합니다.
  const onScroll = () => {
    const el = track.current!;
    const center = el.scrollLeft + el.clientWidth / 2;
    const distances = [...el.children].map((c) => Math.abs((c as HTMLElement).offsetLeft + (c as HTMLElement).offsetWidth / 2 - center));
    setIndex(distances.indexOf(Math.min(...distances)));
  };

  return (
    <div className="gallery">
      <ul
        className="track"
        ref={track}
        tabIndex={0}
        aria-label="작업 갤러리"
        onScroll={onScroll}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
        }}
      >
        {projects.map((p, i) => (
          <li key={p.id} className={i === index ? 'slide on' : 'slide'}>
            <div className={`shot ${p.id}`}>
              <img src={p.image} alt={`${p.title} 이미지`} />
            </div>
            <div className="info">
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              {p.role && <p className="role-tag">{p.role}</p>}
              <ul className="chips">
                {p.tech.map((t) => <li key={t}>{t}</li>)}
                {/* 모바일에서는 앞의 3개만 보이고 나머지는 개수로 */}
                {p.tech.length > 3 && <li className="more">+{p.tech.length - 3}</li>}
              </ul>
              <a className="btn fill" href={`#/work/${p.id}`}>자세히 보기</a>
            </div>
          </li>
        ))}
      </ul>
      <p className="count" aria-hidden="true"><b>{index + 1}</b> / {projects.length}</p>
      <div className="controls">
        <button className="arrow prev" onClick={() => go(index - 1)} disabled={index === 0} aria-label="이전 작업"><i /></button>
        {projects.map((p, i) => (
          <button key={p.id} className="dot" aria-label={`${p.title} 보기`} aria-current={i === index} onClick={() => go(i)} />
        ))}
        <button className="arrow next" onClick={() => go(index + 1)} disabled={index === projects.length - 1} aria-label="다음 작업"><i /></button>
      </div>
    </div>
  );
}
