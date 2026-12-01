# 신민성 포트폴리오

장비의 데이터를 화면에 띄우는 IoT · 프론트엔드 · 임베디드 개발자 신민성의 포트폴리오 사이트입니다.

**사이트: https://smsjh2004.github.io/portfolio/**

![첫 화면](docs/main.jpg)

## 화면 구성

| 순서 | 화면 | 내용 |
| --- | --- | --- |
| 1 | 메인 | 직접 모델링한 3D IoT 게이트웨이와 연결된 모니터 |
| 2 | 이력 | 경력, 학력, 자격, 일하는 방식, 대표 스택 |
| 3 | 기술스택 | 프론트엔드, 임베디드, 데이터 도구와 자격증 |
| 4 | 경력 | 회사와 학교를 시간 순으로 정리한 타임라인 |
| 5 | 강점 | 임베디드 현장을 아는 프론트엔드 |
| 6 | 프로젝트 | 좌우로 넘기는 갤러리와 프로젝트별 상세 화면 |

## 만든 기능

- **3D 장비:** three.js로 도형을 조합해 만들었습니다. 마우스를 따라 기울고, 올려두면 안테나와 LED, 장비 화면이 반응합니다.
- **연결선:** 3D 좌표를 화면 좌표로 바꿔, 장비가 움직여도 선 끝이 장비 옆면을 따라갑니다.
- **블록 스크롤:** CSS scroll snap으로 한 화면씩 넘어가고, 들어올 때 내용이 차례로 나타납니다.
- **한 화면 맞춤:** PC에서는 내용이 화면보다 크면 비율을 줄여 담습니다.
- **오른쪽 목차:** 지금 보고 있는 화면을 강조합니다.
- **갤러리:** 버튼, 점, 방향키, 터치로 넘깁니다.
- **반응형과 접근성:** 모바일 배치, 키보드 포커스 표시, 동작 줄이기 설정을 지원합니다.

메인 화면 모니터의 숫자는 모양을 위한 예시 값입니다.

## 기술

- React, TypeScript, Vite
- three.js (3D 모델)
- simple-icons (기술 아이콘)
- CSS (라이브러리 없이 작성)
- GitHub Actions, GitHub Pages

## 실행

Node.js 24 기준입니다.

```bash
npm install
npm run dev       # 개발 서버 http://localhost:5173
npm run build     # 타입 검사 후 dist/ 생성
npm run preview   # 빌드 결과 확인 http://localhost:4173
```

## 폴더

```
src/
  data.ts           프로필, 프로젝트, 경력, 기술, 자격증 내용
  App.tsx           헤더, 하단 연락처, 주소(#) 라우팅
  pages/            홈, 프로젝트 상세
  components/       화면 블록, 프로필, 타임라인, 갤러리, 목차 등
  three/            3D 장비 모델과 움직임
  styles.css        전체 스타일
public/img/         프로젝트 이미지
```

## 내용 고치기

대부분의 글은 `src/data.ts`에서 고칩니다. 프로젝트를 추가하려면 `projects` 배열에 항목 하나를 더하고 이미지를 `public/img/`에 넣습니다.

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 빌드해 GitHub Pages에 배포합니다.
처음 한 번은 저장소의 **Settings > Pages > Source**를 **GitHub Actions**로 설정해야 합니다.

## 연락

- 이메일: smsjh2004@naver.com
- GitHub: https://github.com/smsjh2004
