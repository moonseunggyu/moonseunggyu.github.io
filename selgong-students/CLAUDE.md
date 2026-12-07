# selgong-students — 자기주도학습센터 학생 화면 (PC)
- lms/CLAUDE.md(상상이상 LMS 규칙)는 이 폴더에 적용하지 않는다. 디자인 툴 원본(폰트·색·레이아웃)을 그대로 따른다.
- 주소: https://moonseunggyu.github.io/selgong-students/ → index.html이 main.dc.html(나의 출결)로 이동.
- 원본: 디자인 툴 zip(301.zip, "자기주도학습센터 학생 화면 레이아웃")은 `zip file/`에 두고 커밋하지 않는다. 새 zip을 반영할 때:
  - 올리는 화면: Main(나의 출결) · Badges(나의 배지) · Notice(공지사항) · Planning(주간학습플래닝 주차 목록) · PlanningNew(새 플래닝 작성) · PlanningEdit(플래닝 수정) · Report(학습 기록) · Ranking(학습 랭킹). `_runtime/`, `assets/`도 함께(302.zip부터 PlanningNew·PlanningEdit 추가, support.js 갱신).
  - 파일명 소문자 변환: PlanningNew → planningnew.dc.html, PlanningEdit → planningedit.dc.html.
  - 올리지 않는 것: BadgeSheet.dc.html(주간 배지 디자인 기본안, 디자인 참고 시트), canvas.json, README.md.
  - 파일명은 영어 소문자로(Main.dc.html → main.dc.html 등), 페이지 안 링크(`href="Main.dc.html"` 등)도 모두 소문자로 바꾼다.
  - `<meta charset>` 다음에 `<meta name="viewport" content="width=1440">`를 넣는다. 원본은 PC(1440px) 화면만 있고 반응형이 없어서, 폰에서는 PC 화면 전체가 축소돼 보이게 한다(device-width로 두면 레이아웃이 깨짐). 모바일 반응형을 만들면 device-width로 바꾼다.

## 원본에 없는 추가 수정 (새 zip 반영 시 다시 넣기)
- 나의 출결(main) '오늘의 공부 운세' 카드 뽑기 연출(원본은 누르면 0.45초 뒤집힘만): 타로 셔플 → 뒤집기, 약 2.3초.
  - 마크업: 버튼에 `class="fcBtn"`, 뒤 카드 2장 `fcBack1`·`fcBack2`, 앞 카드 `fcFront`(첫 자식으로 금빛 테두리 `.fcGlow`: 회전하는 conic-gradient + 안쪽 3px 덮개, 끝 자식으로 하얀 빛 `.fcFlash`), 결과 캐릭터 img `fcChar`. 뒤 카드 뒷면 무늬(원본은 단색): 둘 다 12px 점무늬(background-image radial-gradient) + 안쪽 7px 테두리선 + overflow hidden. 카드1(#D6DCF7)은 파란 계열로 가운데 별 18px와 모서리 작은 별 2개, 카드2(#9AA8EC)는 흰색 계열로 가운데 점선 원 + 달(앞 카드 아이콘과 같은 모양) 44px, 노란·흰 작은 별.
  - CSS(`<style>`): flipIn을 -90도 → 10도(70%) → 0도로(앞 카드가 90도까지 돈 걸 이어서 돌고 살짝 지나쳤다 멈춤), 0.5초. `fcSpin` 회전, 앞 카드 hover 시 3px 떠오름, `.fcFront > :not(.fcGlow):not(.fcFlash){position:relative}`(글자가 금빛 층 위에 오게).
  - 스크립트: draw → `drawCard()`. ① 셔플 1초(앞 카드도 같이 섞임: 앞 카드 왼쪽·카드2 오른쪽으로 104px 빠졌다가 가장 멀어진 순간 z-index를 바꿔 앞 카드가 맨 뒤로 → 가운데로 돌아옴 → 앞 카드 오른쪽·카드1 왼쪽으로 빠졌다가 앞 카드가 다시 맨 앞으로 → 제자리. z-index는 0.25·0.75 시점 setTimeout으로 바꿈) ② 기 모으기 0.58초(앞 카드 떠오르며 점점 세게 떨림, 금빛 테두리 켜짐) ③ 0.18초 하얀 빛 + rotateY 90도 ④ drawn → 별 반짝이 14개가 사방으로(`sparkle()`, body에 fixed 층으로 잠깐) + 캐릭터 통 튀어 오름. 구간별 easing(방향 바뀌는 순간 속도 0). 움직임 줄이기 설정이면 바로 결과. 연출 중 다시 눌러도 무시(fcBusy), unmount 때 타이머·반짝이 층 정리.
- 상단 메뉴 순서: 나의 학습 → 주간학습플래닝 → 학습 리포트(원본은 나의 학습 → 학습 리포트 → 주간학습플래닝). 6개 화면 GNB 모두 report·planning 링크 두 줄 순서를 바꾼다.
- 상단 메뉴 선택 박스 미끄러짐(원본은 화면이 바뀌며 박스가 새 자리에 바로 찍힘): `tab-slide.js`(이 폴더). 각 화면 `<head>`의 support.js 다음 줄에 `<script src="./tab-slide.js"></script>`만 넣으면 된다(마크업은 원본 그대로). 스크립트가 현재 메뉴(배경 rgba(255,255,255,.16)) 배경을 떼어 같은 색 사각 박스 하나로 바꾼다(SlideTabs 참고, 둥글게 하지 않음). 다른 메뉴를 누르면 박스가 그 메뉴까지 0.3초 동안 미끄러진 뒤 이동(마우스를 올리기만 해서는 움직이지 않음 — 사용자 요청). 같은 메뉴·Ctrl/Cmd/Shift 클릭은 기본 동작, 움직임 줄이기면 바로 이동. (리퀴드 글래스 탭은 해 봤다가 되돌림, 쓰지 않음)
- 화면 전환 때 '조립되는' 모습 줄이기(원본은 빈 화면 → 한꺼번에 등장 → 글꼴이 맑은 고딕에서 Pretendard로 바뀌며 글자·상자가 밀림):
  - 각 화면 `<title>` 다음 줄에 `<link rel="preload" href="./assets/b474822a758bab1f6da1882aedc20cff.woff2" as="font" type="font/woff2" crossorigin>`와 `<script src="./page-ready.js"></script>`(support.js보다 먼저).
  - `@font-face`의 `font-display:swap` → `block`(기본 글꼴로 먼저 그렸다가 바뀌며 밀리지 않게).
  - `page-ready.js`: 런타임이 그린 화면(#dc-root 안 header)과 Pretendard 준비가 끝날 때까지 body를 투명하게 두었다가 0.15초 페이드 인. 최대 1.5초 뒤엔 무조건 보임, bfcache 복귀는 바로 보임, 움직임 줄이기면 페이드 없음.
  - 헤더 로고 img(696cdeb4…png, 368×57)에 `aspect-ratio: 368 / 57` 추가(불러오기 전에도 자리 확보). 다른 이미지는 원본에 이미 크기·비율이 있음.
  - 글꼴 파일이 2MB(Pretendard Variable 전체)라 첫 방문은 느릴 수 있다. 줄이려면 한글 2,350자+영문 서브셋 woff2로 바꾸는 것을 검토(이 PC엔 서브셋 도구 없음).
- 운세 결과 카드 수푸리 이미지(fcChar): 원본은 right -6px · top 4px · 92px라 카드 오른쪽 경계에 걸려 잘려 보인다. right 8px · top 8px · 86px로 안쪽에 넣는다(글자 오른쪽 여백 70px+카드 안쪽 18px과 안 겹침).
