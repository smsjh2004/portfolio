import { useEffect, useState } from 'react';

const items = [
  { id: 'intro', label: '이력' },
  { id: 'stack', label: '기술스택' },
  { id: 'history', label: '경력' },
  { id: 'embedded', label: '강점' },
  { id: 'work', label: '프로젝트' },
];

/** 오른쪽 목차. 첫 화면에서는 숨기고, 지금 보고 있는 블록을 강조합니다. */
export default function SideIndex() {
  const [current, setCurrent] = useState('');

  useEffect(() => {
    // 화면 가운데를 지나간 마지막 블록이 현재 위치입니다.
    const update = () => {
      const passed = items.filter((i) => document.getElementById(i.id)!.getBoundingClientRect().top <= window.innerHeight / 2);
      setCurrent(passed.length ? passed[passed.length - 1].id : '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav className={current ? 'side-index' : 'side-index off'} aria-label="화면 목차">
      {items.map((i) => (
        <a
          key={i.id}
          href={`#/${i.id}`}
          aria-current={current === i.id ? 'true' : undefined}
          onClick={(e) => {
            // 같은 주소를 다시 눌러도 이동하도록 직접 스크롤합니다.
            e.preventDefault();
            document.getElementById(i.id)!.scrollIntoView();
          }}
        >
          <span>{i.label}</span>
          <i />
        </a>
      ))}
    </nav>
  );
}
