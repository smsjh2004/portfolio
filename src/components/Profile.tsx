import { siPython, siReact, siTypescript } from 'simple-icons';
import { certificates, profile } from '../data';

const mainStack = [
  { name: 'TypeScript', icon: siTypescript },
  { name: 'React', icon: siReact },
  { name: 'React Native', icon: siReact },
  { name: 'Python', icon: siPython },
];

const ways = [
  { title: '일찍 시작했고, 빨리 적응합니다.', text: '고등학생 때부터 장비와 화면을 만졌습니다.' },
  { title: '장비와 사람 사이를 잇습니다.', text: '데이터는 화면으로, 현장의 말은 개발로 옮깁니다.' },
  { title: '커뮤니케이션', text: '현장, 고객, 개발 사이를 직접 조율해 왔습니다.' },
  { title: '불편하면 자동화합니다.', text: '손으로 하던 확인을 프로그램으로 바꿔 왔습니다.' },
];

const facts = [
  { label: '경력', lines: ['주식회사 엠투엠테크', '2021.10 ~ 2026.06 (4년 9개월)'] },
  { label: '학력', lines: ['대림대학교 융합소프트웨어학과 (2023 ~ 2024)', '삼일공업고등학교 사물인터넷과 (2020 ~ 2023)'] },
  { label: '자격', lines: [certificates.slice(0, 3).map((c) => c.name).join(', '), `외 ${certificates.length - 3}개`] },
];

const numbers = [
  { value: '4년 9개월', label: '실무 경력' },
  { value: '웹 · 앱', label: 'React, React Native 개발' },
  { value: `${certificates.length}개`, label: '보유 자격증' },
];

/** 두 번째 화면: 나를 한눈에 보여주는 이력 */
export default function Profile() {
  return (
    <div className="hero-copy">
      <div>
        <div className="identity">
          <div>
            <p className="role">프론트엔드 · 임베디드 엔지니어</p>
            <h2>{profile.name}</h2>
            <p className="english">Shin Min Sung</p>
          </div>
        </div>
        <p className="motto">화면을 만들고, 장비를 움직입니다.</p>
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.lines.map((l) => <span key={l}>{l}</span>)}</dd>
            </div>
          ))}
          <div>
            <dt>연락</dt>
            <dd>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.github}>github.com/smsjh2004</a>
            </dd>
          </div>
        </dl>
      </div>

      <div>
        <ul className="numbers">
          {numbers.map((n) => (
            <li key={n.label}><b>{n.value}</b>{n.label}</li>
          ))}
        </ul>
        <div className="strengths">
          <h3>이렇게 일합니다</h3>
          <ul>
            {ways.map((w) => (
              <li key={w.title}>
                <h4>{w.title}</h4>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="main-stack">
          <h3>대표 스택</h3>
          <ul>
            {mainStack.map((s) => (
              <li key={s.name}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon.path} /></svg>
                {s.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
