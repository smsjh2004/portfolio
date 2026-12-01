// 내용은 이 파일만 고치면 됩니다.
import type { IconName } from "./components/TechStack";

export const profile = {
  name: '신민성',
  shortName: '민성',
  email: 'smsjh2004@naver.com',
  github: 'https://github.com/smsjh2004',
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  image: string;
  features: string[];
  tech: string[];
  /** 맡은 역할. 있으면 갤러리와 상세 화면에 표시됩니다. */
  role?: string;
  /** 만든 이유, 어려웠던 점, 내 역할. 비워 두면 화면에 나오지 않습니다. */
  story: string[];
  link: { label: string; url: string };
  repo?: string;
  /** 상세 화면에 나오는 화면 캡처 */
  shots?: { src: string; caption: string }[];
};

// 프로젝트를 추가하려면 아래 배열에 한 항목을 더하세요.
export const projects: Project[] = [
  {
    id: 'katsu',
    role: '웹 개발 · 운영',
    title: '모듬맨 돈까스 일지',
    summary: '돈까스집 101곳을 티어와 지도로 보는 모바일 웹',
    image: './img/katsu.png',
    features: ['티어 목록과 지도로 가게 찾기', '방문 기록과 사진 보기', '돈까스 사진 퀴즈', '랭킹, 통계, 방명록'],
    tech: ['React', 'Vite', 'Google Sheets', 'Apps Script', 'Supabase', '카카오맵'],
    story: [],
    link: { label: '돈까스 일지 열기', url: 'https://modum-man.vercel.app/' },
    shots: [
      { src: './img/katsu.png', caption: '티어별 목록' },
      { src: './img/katsu-detail.jpg', caption: '가게 상세와 방문 기록' },
      { src: './img/katsu-map.jpg', caption: '지도에서 가게 찾기' },
      { src: './img/katsu-rank.jpg', caption: '투표 랭킹' },
      { src: './img/katsu-quiz.jpg', caption: '사진 퀴즈' },
    ],
  },
  {
    id: 'ddo',
    role: '앱 개발',
    title: '또직관',
    summary: 'K리그 직관을 일지와 지출로 남기는 모바일 앱',
    image: './img/ddo-icon.png',
    features: ['경기 일정을 달력으로 확인', '직관 일지와 사진 기록', '지출과 굿즈 관리', '직관 기록 분석'],
    tech: ['React Native', 'Expo', 'Supabase', '카카오 로그인', 'AdMob'],
    story: [],
    link: { label: '또직관 GitHub 보기', url: 'https://github.com/smsjh2004/ddo-kleague' },
  },
  {
    id: 'worldmap',
    title: 'Global Relations Dashboard',
    summary: '대한민국 중심의 국제 관계와 정세를 세계 지도로 보는 대시보드',
    role: '기획 총괄',
    image: './img/grd-country.jpg',
    features: ['한국과의 무역선 표시 (흑자·적자 구분, 상위 N개 선택)', 'FTA 발효국, 여행경보 단계별 지도 필터와 국가 검색', '국가를 누르면 여행경보, 무역수지, 재외동포, 경제 지표 확인', '공관 위치와 결속 지수를 보여주는 국가 상세 화면'],
    tech: ['React', 'TypeScript', 'D3.js', 'TopoJSON', 'Vite', '외교부 공공데이터 API'],
    story: [],
    link: { label: '대시보드 열기', url: 'https://grd-btm.pages.dev/' },
    repo: 'https://github.com/smsjh2004/worldmap',
    shots: [
      { src: './img/grd-map.jpg', caption: '대한민국 중심 세계 지도와 필터' },
      { src: './img/grd-trade.jpg', caption: '무역선 표시' },
      { src: './img/grd-popup.jpg', caption: '국가 요약 카드' },
      { src: './img/grd-country.jpg', caption: '국가 상세 화면' },
    ],
  },
  {
    id: 'overstack',
    title: '오버스택 (Overstack)',
    summary: '테트리스와 로그라이크를 합친 웹 게임',
    role: '게임 개발',
    image: './img/overstack.svg',
    features: ['던전에 블록을 놓아 길을 내는 지도 진행', '표식을 덮으면 그 자리에서 테트리스 전투', '장신구, 강화, 이벤트, 상점', '설정과 진행 상황 저장, 효과음과 배경음악'],
    tech: ['React', 'TypeScript', 'Zustand', 'Vite', 'Vitest'],
    story: [],
    link: { label: 'GitHub 보기', url: 'https://github.com/smsjh2004/over-stack' },
  },
];

type History = {
  period: string;
  title: string;
  subtitle: string;
  kind: 'school' | 'work';
  note?: string;
  groups: { title: string; items: string[] }[];
};

// 위에서부터 보이는 순서입니다. groups 에 소제목과 한 일을 추가하세요.
export const history: History[] = [
  {
    period: '2021 ~ 2026',
    title: '주식회사 엠투엠테크',
    subtitle: '웹·앱 프론트엔드 개발, 개발운영',
    kind: 'work',
    note: '2021년 도제교육으로 선취업, 2023년 정식 입사',
    groups: [
      { title: 'ELSA CLOUD 웹/앱 프론트엔드', items: ['TypeScript와 React 중심의 프론트엔드 개발 참여', '웹: 유지보수, 페이지 개발, 이슈 처리', '앱: React Native 모바일 앱 개발', '사용 편의성을 고려한 UI 개선'] },
      { title: '개발운영과 QA', items: ['QA 작업 수행', '운영 중인 시스템의 동작 상태 확인', '수집 데이터 검증과 확인', '고객과 소통하며 현장 문제 확인과 대응', '지역본부, 광역 담당자, 유지보수 업체 간 업무 조율과 설치 일정 관리'] },
      { title: '디바이스 자동 통신 확인 프로그램', items: ['문제: 현장에 설치된 IoT 장비가 늘어나 관리 자동화가 필요', '역할: 단독 개발. Python으로 자동 통신 확인 프로그램 제작 (ChatGPT 활용)', 'Linux 환경에서 장비 접속 확인', '결과: 3,000대가 넘는 장비의 접속 확인을 자동화'] },
      { title: '승강기 통합관리 플랫폼', items: ['플랫폼 구축·운영 업무 참여', 'AIoT 게이트웨이 설치 현황과 현장별 운영 정보 관리', 'CAN 통신과 장비 로그 분석'] },
      { title: '데이터 관리', items: ['PostgreSQL 조회와 관리', 'SQL로 현장 데이터 확인', 'Google Sheets 데이터 정리와 검증'] },
    ],
  },
  { period: '2023 ~ 2024', title: '대림대학교', subtitle: '융합소프트웨어학과', note: '회사와 병행하며 주말마다 통학', kind: 'school', groups: [] },
  { period: '2020 ~ 2023', title: '삼일공업고등학교', subtitle: '사물인터넷과', note: '도제교육으로 재학 중 선취업', kind: 'school', groups: [] },
];

export const embedded = [
  { title: '장비에 접속합니다', text: 'Python 자동 통신 확인 프로그램을 혼자 개발해 3,000대가 넘는 장비의 접속 확인을 자동화했습니다.', tools: 'Linux, Python' },
  { title: '신호를 읽습니다', text: 'CAN 통신과 장비 로그를 분석해 현장에서 생긴 문제를 확인합니다.', tools: 'CAN, log' },
  { title: '현장까지 연결합니다', text: 'AIoT 게이트웨이 설치 현황을 관리하고, 수집한 데이터를 검증합니다.', tools: 'AIoT gateway, PostgreSQL' },
];

type Tech = { name: string; icon?: IconName; mark?: string; main?: boolean };

export const stack: { group: string; items: Tech[] }[] = [
  {
    group: '프론트엔드',
    items: [
      { name: 'TypeScript', icon: 'typescript', main: true },
      { name: 'React', icon: 'react', main: true },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'React Native', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Expo', icon: 'expo' },
    ],
  },
  {
    group: '임베디드와 시스템',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Linux', icon: 'linux' },
      { name: 'CAN 통신', mark: 'CAN' },
      { name: 'SSH', mark: '>_' },
    ],
  },
  {
    group: '데이터와 도구',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
];

export const certificates = [
  { name: '프로그래밍기능사', date: '2023.04', issuer: '한국산업인력공단' },
  { name: '정보통신기능사', date: '2022.07', issuer: '한국방송통신전파진흥원' },
  { name: '통신선로기능사', date: '2022.07', issuer: '한국방송통신전파진흥원' },
  { name: '워드프로세서', date: '2020.12', issuer: '대한상공회의소' },
  { name: 'ITQ 인터넷 A등급', date: '2020.10', issuer: '한국생산성본부' },
  { name: 'DIAT 인터넷정보검색 고급', date: '2020.07', issuer: '한국정보통신진흥협회' },
];
