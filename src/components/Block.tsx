import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = { id: string; className?: string; fit?: boolean; children: ReactNode };

/** 스크롤 한 번에 한 칸씩 보이는 화면 블록. 들어올 때 글자가 차례로 나타납니다. */
export default function Block({ id, className = '', fit = true, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = section.current!;
    // 조금이라도 충분히 보이면 등장, 완전히 벗어나면 초기화해 다시 재생합니다.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.15) setShown(true);
        else if (!entry.isIntersecting) setShown(false);
      },
      { threshold: [0, 0.15] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // PC에서는 내용이 화면보다 크면 줄여서 한 화면에 담습니다. 모바일은 그대로 두고 이어서 스크롤합니다.
  useEffect(() => {
    if (!fit) return;
    const el = inner.current!;
    const resize = () => {
      el.style.zoom = '1';
      if (window.innerWidth <= 900) return;
      const room = window.innerHeight - 112;
      let zoom = Math.min(1, room / el.offsetHeight);
      el.style.zoom = String(zoom);
      // 줄이면 폭이 달라져 높이도 바뀌므로, 아직 넘치면 한 번 더 맞춥니다.
      const height = el.getBoundingClientRect().height;
      if (height > room) zoom *= room / height;
      // 글자를 읽을 수 있게 0.8배까지만 줄이고, 그래도 넘치면 블록 안에서 스크롤합니다.
      el.style.zoom = String(Math.max(0.8, zoom));
    };
    resize();
    document.fonts.ready.then(resize);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [fit]);

  return (
    <section id={id} ref={section} className={`block ${className}`} data-in={shown || undefined}>
      <div className="block-inner" ref={inner}>{children}</div>
    </section>
  );
}
