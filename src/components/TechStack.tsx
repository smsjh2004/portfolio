import {
  siCss, siExpo, siGit, siGithub, siGitlab, siHtml5, siJavascript, siLinux, siNodedotjs,
  siPostgresql, siPython, siReact, siSupabase, siTypescript, siVite,
} from 'simple-icons';
import { certificates, stack } from '../data';

const icons = {
  html: siHtml5, css: siCss, javascript: siJavascript, typescript: siTypescript, react: siReact,
  vite: siVite, expo: siExpo, python: siPython, linux: siLinux, postgresql: siPostgresql,
  supabase: siSupabase, git: siGit, github: siGithub, gitlab: siGitlab, nodejs: siNodedotjs,
};

export type IconName = keyof typeof icons;

export default function TechStack() {
  return (
    <div className="stack">
      {stack.map((group) => (
        <div key={group.group}>
          <h3>{group.group}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item.name} className={item.main ? 'main' : undefined}>
                <span className="icon" aria-hidden="true">
                  {item.icon ? (
                    <svg viewBox="0 0 24 24"><path d={icons[item.icon].path} /></svg>
                  ) : (
                    item.mark
                  )}
                </span>
                {item.name}
                {item.main && <em>주력</em>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="certs">
        <h3>자격증</h3>
        <ul>
          {certificates.map((c) => (
            <li key={c.name}>
              <b>{c.name}</b>
              <span>{c.date}, {c.issuer}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
