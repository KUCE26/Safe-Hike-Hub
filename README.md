# 북한산 안심 산행 허브 (Bukhansan Safe-Hike Hub)

팀 BMI(Bukhansan-Missing Intelligence)의 수업 조별 프로젝트 사이트예요. 정릉 등산로 아래 빈 카페를 북한산에서 길을 잃은 등산객을 찾는 허브로 바꾸는 설계와, 그 허브를 돌려 보는 3D 시뮬레이션을 모았어요.

- 주소: https://kuce26.github.io/Safe-Hike-Hub/
- 팀: Taemin Kim · Jueon Park · Euijin Woo · Junho Choi
- KUCE26 첫 화면의 「팀 프로젝트」(https://kuce26.github.io/team.html)에서 들어와요.

## 쪽

| 파일 | 내용 |
|---|---|
| `index.html` | 대시보드. 오른쪽 목차(소개 · 자동 시연 · 관제실 · 결과 · 포스터 발표)를 누르면 가운데 미리보기와 오른쪽 아래 세부 칸이 바뀌어요 |
| `simulation.html` | 3D 시뮬레이션(한 파일). 주소에 # 없이 열면 자동 시연, `#room` 관제실, `#results` 가상 사고 1,000건 결과 |
| `files/bmi-safe-hike-hub-poster.pdf` | 포스터 PDF(A1 가로) |

그룹 포트폴리오는 수업 워크북 양식 위에 쓴 것이라 올리지 않았어요.

## 파일 규칙

- 빌드가 없는 정적 사이트예요(`.nojekyll`).
- `assets/dash.css`는 KUCE26 공통 대시보드 양식(정본 v4.2.0)의 사본이에요. 다른 KUCE26 저장소와 같은 파일이라 이 저장소에서 고치지 않아요. 이 사이트에만 쓰는 스타일은 `assets/site.css`에 둬요. 색은 토큰으로만 써요.
- `simulation.html`은 Claude로 만든 시뮬레이션 앱을 그대로 옮긴 파일이에요. 대시보드 양식을 입히지 않고 고치지 않아요. 바꿀 때는 새 판 파일로 통째로 바꿔요.
  - 바깥에서 불러오는 것은 글꼴(Pretendard, jsDelivr)뿐이에요. 이 브라우저에 언어(`bh-lang`)와 화면 구성(`bh-view`)만 저장해요.
- CSS · JS를 바꾸면 `index.html`의 주소 끝 `?v=` 숫자를 하나 올려요(GitHub Pages가 파일을 10분 캐시해요).
- 대시보드의 시뮬레이션 미리보기는 마우스가 있는 넓은 화면에서만 실제 시뮬레이션을 끼워 넣고, 그 밖에는 정지 화면(`assets/img/sim-*.webp`)을 보여요.

시뮬레이션과 포스터의 그림 일부는 Claude로 만들었고, 포스터에 그렇게 표기했어요.
