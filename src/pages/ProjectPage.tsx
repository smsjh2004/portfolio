import type { Project } from '../data';

export default function ProjectPage({ project }: { project: Project }) {
  return (
    <div className="page">
      <a className="muted" href="#/work">프로젝트 목록으로</a>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      {project.role && <p className="role-tag">{project.role}</p>}
      <div className="detail">
        <div>
          <h2>할 수 있는 것</h2>
          <ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <h2>사용 기술</h2>
          <ul className="chips">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          {project.story.length > 0 && (
            <>
              <h2>만든 이야기</h2>
              {project.story.map((s) => <p key={s}>{s}</p>)}
            </>
          )}
          <div className="buttons left">
            <a className="btn fill" href={project.link.url}>{project.link.label}</a>
            {project.repo && <a className="btn" href={project.repo}>GitHub 보기</a>}
          </div>
        </div>
        <img src={project.image} alt={`${project.title} 이미지`} />
      </div>
      {project.shots && (
        <section className={`shots ${project.id}`}>
          <h2>화면</h2>
          <ul>
            {project.shots.map((shot) => (
              <li key={shot.src}>
                <a href={shot.src} target="_blank" rel="noreferrer">
                  <img src={shot.src} alt={shot.caption} loading="lazy" />
                </a>
                <p>{shot.caption}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
