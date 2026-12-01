const cards = [
  { x: 118, title: '연결 장비', value: '128', bars: [8, 12, 10, 18, 14, 22, 16] },
  { x: 289, title: '정상 가동', value: '97%', bars: [14, 16, 12, 20, 18, 17, 22] },
  { x: 460, title: '수신 데이터', value: '4,876', bars: [6, 10, 18, 12, 20, 15, 24] },
];

/** 장비와 연결된 통계 화면. 숫자는 모두 모양을 위한 예시입니다. */
export default function Monitor({ active }: { active: boolean }) {
  return (
    <div className={active ? 'monitor on' : 'monitor'} role="img" aria-label="장비와 연결된 통계 화면 예시">
      <div className="screen">
        <div className="bar"><i /><i /><i /><span><b />연결됨</span></div>
        <svg className="stats" viewBox="0 0 640 360">
          {/* 왼쪽 메뉴 */}
          <circle className="orange" cx="22" cy="22" r="8" />
          <rect className="menu-on" x="10" y="48" width="88" height="26" rx="7" />
          {['대시보드', '장비 현황', '통계', '로그', '설정'].map((m, i) => (
            <text key={m} className={i === 0 ? 'accent' : 'sub'} x="22" y={65 + i * 34}>{m}</text>
          ))}
          <path className="rule" d="M108 0V360" />

          {/* 상단 배너 */}
          <rect className="banner" x="118" y="10" width="512" height="86" rx="12" />
          <text className="banner-title" x="138" y="46">모든 장비가 연결되었습니다</text>
          <text className="banner-sub" x="138" y="68">실시간 상태를 한 화면에서 확인하세요</text>
          <rect className="dark-fill" x="526" y="24" width="82" height="52" rx="8" />
          <path className="spark" d="M536 62L552 52L566 57L582 40L598 34" />

          {/* 요약 카드 */}
          {cards.map((c) => (
            <g key={c.title}>
              <rect className="panel" x={c.x} y="106" width="170" height="76" rx="12" />
              <text className="sub" x={c.x + 14} y="128">{c.title}</text>
              <text className="value" x={c.x + 14} y="164">{c.value}</text>
              {c.bars.map((h, i) => (
                <rect key={i} className="orange" x={c.x + 108 + i * 7} y={168 - h * 1.3} width="4" height={h * 1.3} rx="2" />
              ))}
            </g>
          ))}

          {/* 도넛 */}
          <rect className="panel" x="118" y="192" width="170" height="158" rx="12" />
          <text className="label" x="132" y="214">장비 상태</text>
          <g transform="rotate(-90 203 280)" fill="none" strokeWidth="14">
            <circle cx="203" cy="280" r="46" stroke="#ff8a33" pathLength="100" strokeDasharray="68 32" />
            <circle cx="203" cy="280" r="46" stroke="#ffc08a" pathLength="100" strokeDasharray="20 80" strokeDashoffset="-70" />
            <circle cx="203" cy="280" r="46" stroke="#8a5a35" pathLength="100" strokeDasharray="8 92" strokeDashoffset="-91" />
          </g>
          <text className="value center" x="203" y="289">128</text>

          {/* 선 그래프 */}
          <rect className="panel" x="298" y="192" width="332" height="158" rx="12" />
          <text className="label" x="312" y="214">데이터 수신 추이</text>
          <path className="rule dashed" d="M312 244H616M312 280H616M312 316H616" />
          <path className="line soft" d="M312 322C340 318 355 292 386 296S432 318 462 304 505 262 536 276 590 300 616 286" />
          <path className="line" d="M312 306C336 300 352 262 384 266S430 298 462 280 508 222 540 236 586 268 616 240" />
        </svg>
      </div>
      <div className="neck" />
      <div className="foot" />
    </div>
  );
}
