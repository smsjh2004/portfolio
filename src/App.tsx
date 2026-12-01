import { useEffect, useState } from 'react';
import { siGithub } from 'simple-icons';
import { profile, projects } from './data';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';

// 주소의 # 뒤를 읽는 간단한 라우터. 서버 설정 없이 GitHub Pages에서 동작합니다.
const readPath = () => window.location.hash.replace(/^#\/?/, '');

const menu = [
  { id: 'history', label: '경력' },
  { id: 'stack', label: '기술스택' },
  { id: 'work', label: '프로젝트' },
];

export default function App() {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const onChange = () => setPath(readPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    // #/work 처럼 영역 이름이면 홈의 그 위치로 스크롤합니다.
    const section = document.getElementById(path);
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [path]);

  const project = projects.find((p) => path === `work/${p.id}`);

  return (
    <div className="wrap">
      <header>
        <a className="logo" href="#/">{profile.shortName}</a>
        <nav aria-label="메뉴">
          {menu.map((m) => <a key={m.id} href={`#/${m.id}`}>{m.label}</a>)}
          <a href={`mailto:${profile.email}`}>연락</a>
        </nav>
      </header>
      <main>{project ? <ProjectPage project={project} /> : <Home />}</main>
      <footer>
        <p>채용, 협업, 커뮤니티 이야기 모두 환영해요.</p>
        <a className="contact" href={`mailto:${profile.email}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 3.2V17h16V8.2l-8 5.3-8-5.3ZM5.2 7l6.8 4.5L18.8 7H5.2Z" /></svg>
          {profile.email}
        </a>
        <a className="contact" href={profile.github}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg>
          GitHub
        </a>
      </footer>
    </div>
  );
}
