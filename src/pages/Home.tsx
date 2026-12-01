import { useEffect } from 'react';
import { embedded } from '../data';
import Block from '../components/Block';
import Gallery from '../components/Gallery';
import GatewayStage from '../components/GatewayStage';
import Profile from '../components/Profile';
import SideIndex from '../components/SideIndex';
import TechStack from '../components/TechStack';
import Timeline from '../components/Timeline';

export default function Home() {
  // 블록 단위 스크롤은 홈에서만 켭니다.
  useEffect(() => {
    document.documentElement.classList.add('snap');
    return () => document.documentElement.classList.remove('snap');
  }, []);

  // 첫 화면이 절반 넘게 보이는 동안에는 헤더를 숨깁니다.
  useEffect(() => {
    const root = document.documentElement;
    // 관찰 결과가 오기 전에도 첫 화면이면 바로 숨깁니다.
    root.classList.toggle('hero-view', window.scrollY < window.innerHeight / 2);
    const observer = new IntersectionObserver(
      ([entry]) => root.classList.toggle('hero-view', entry.intersectionRatio > 0.5),
      { threshold: [0, 0.5, 0.51] },
    );
    observer.observe(document.getElementById('top')!);
    return () => {
      observer.disconnect();
      root.classList.remove('hero-view');
    };
  }, []);

  return (
    <>
      <SideIndex />

      <Block id="top" className="main-block" fit={false}>
        <GatewayStage />
        <a className="down" href="#/intro" aria-label="다음 화면으로"><i /></a>
      </Block>

      <Block id="intro" className="intro-block">
        <Profile />
      </Block>

      <Block id="stack">
        <h2>기술 스택</h2>
        <TechStack />
      </Block>

      <Block id="history">
        <h2>경력</h2>
        <p className="lead history-lead">고등학생 때 실무를 시작해, 일과 대학 공부를 함께 해 왔어요.</p>
        <Timeline />
      </Block>

      <Block id="embedded">
        <h2>임베디드 현장을 아는 프론트엔드</h2>
        <p className="lead">사물인터넷과에서 시작해, 장비의 신호가 화면에 닿기까지를 직접 다뤄 왔어요.</p>
        <div className="triple">
          {embedded.map((e) => (
            <div key={e.title}>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              <code>{e.tools}</code>
            </div>
          ))}
        </div>
      </Block>

      <Block id="work">
        <h2>프로젝트</h2>
        <Gallery />
      </Block>
    </>
  );
}
