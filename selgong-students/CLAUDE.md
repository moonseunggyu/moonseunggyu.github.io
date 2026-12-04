# selgong-students — 자기주도학습센터 학생 화면 (PC)
- lms/CLAUDE.md(상상이상 LMS 규칙)는 이 폴더에 적용하지 않는다. 디자인 툴 원본(폰트·색·레이아웃)을 그대로 따른다.
- 주소: https://moonseunggyu.github.io/selgong-students/ → index.html이 main.dc.html(나의 출결)로 이동.
- 원본: 디자인 툴 zip(301.zip, "자기주도학습센터 학생 화면 레이아웃")은 `zip file/`에 두고 커밋하지 않는다. 새 zip을 반영할 때:
  - 올리는 화면: Main(나의 출결) · Badges(나의 배지) · Notice(공지사항) · Report(학습 기록) · Ranking(학습 랭킹) · Planning(주간학습플래닝 주차 목록). `_runtime/`, `assets/`도 함께.
  - 올리지 않는 것: BadgeSheet.dc.html(주간 배지 디자인 기본안, 디자인 참고 시트), canvas.json, README.md.
  - 파일명은 영어 소문자로(Main.dc.html → main.dc.html 등), 페이지 안 링크(`href="Main.dc.html"` 등)도 모두 소문자로 바꾼다.
  - `<meta charset>` 다음에 `<meta name="viewport" content="width=1440">`를 넣는다. 원본은 PC(1440px) 화면만 있고 반응형이 없어서, 폰에서는 PC 화면 전체가 축소돼 보이게 한다(device-width로 두면 레이아웃이 깨짐). 모바일 반응형을 만들면 device-width로 바꾼다.
