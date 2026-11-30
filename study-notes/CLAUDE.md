# study-notes — 나만의 학습노트 우수학생 포스터 & QR 웹
- 루트 CLAUDE.md(상상이상 LMS 규칙: Pretendard 전용, 마감 표시 금지, 1300px 컨테이너 등)는 이 폴더에 적용하지 않는다. 이 폴더는 디자인 툴 원본(폰트·색·레이아웃)을 그대로 따른다.
- 주소: https://moonseunggyu.github.io/study-notes/ → index.html이 recruit.dc.html로 이동(QR이 가리키는 주소).
- 디자인 툴 zip(201.zip 등)은 `zip file/`에 두고 커밋하지 않는다. 반영할 때:
  - 파일명은 영어 소문자로(Recruit.dc.html → recruit.dc.html).
  - 스크립트 안 `'/_blob/' + id` 이미지 경로는 GitHub Pages에서 깨지므로 `'./assets/' + id + 확장자`로 바꾼다.
  - `<head>`에 `<meta name="viewport" content="width=device-width, initial-scale=1">`를 넣는다(없으면 폰에서 PC 화면이 축소돼 보임).
  - GNB 메뉴 클릭 보정(202부터): 원본은 스크롤 중 지나가는 구역 메뉴가 깜빡 켜진다(메뉴 순서 ≠ 화면 순서). 메뉴 `<a>`에 `onClick="{{goA/goJ/goR/goN}}"`·`aria-current`를 달고, componentDidMount의 onSpy를 `goSection`(누른 메뉴 바로 켜고 스크롤 멈출 때까지 감지 잠금) 버전으로 바꾼다. 새 zip을 반영할 때 이전 recruit.dc.html에서 옮겨 온다.
  - GNB '신청하기'는 맨 아래 마무리 CTA(`id="apply"`, "다음 우수학생은 바로 여러분!" + 공모전 참여하기 버튼)로 간다(#join 아님). 감지 순서 about(3단계·모집 정보 포함) → judge → archive → apply, 페이지 끝까지 내리면 apply.
- `_runtime/`은 이 폴더 전용 런타임(루트 support.js와 별개). 루트 GNB·Footer를 불러오지 않는다.
