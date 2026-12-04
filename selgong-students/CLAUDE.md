# selgong-students — 자기주도학습센터 학생 화면 (PC)
- lms/CLAUDE.md(상상이상 LMS 규칙)는 이 폴더에 적용하지 않는다. 디자인 툴 원본(폰트·색·레이아웃)을 그대로 따른다.
- 주소: https://moonseunggyu.github.io/selgong-students/ → index.html이 main.dc.html(나의 출결)로 이동.
- 원본: 디자인 툴 zip(301.zip, "자기주도학습센터 학생 화면 레이아웃")은 `zip file/`에 두고 커밋하지 않는다. 새 zip을 반영할 때:
  - 올리는 화면: Main(나의 출결) · Badges(나의 배지) · Notice(공지사항) · Planning(주간학습플래닝 주차 목록) · Report(학습 기록) · Ranking(학습 랭킹). `_runtime/`, `assets/`도 함께.
  - 올리지 않는 것: BadgeSheet.dc.html(주간 배지 디자인 기본안, 디자인 참고 시트), canvas.json, README.md.
  - 파일명은 영어 소문자로(Main.dc.html → main.dc.html 등), 페이지 안 링크(`href="Main.dc.html"` 등)도 모두 소문자로 바꾼다.
  - `<meta charset>` 다음에 `<meta name="viewport" content="width=1440">`를 넣는다. 원본은 PC(1440px) 화면만 있고 반응형이 없어서, 폰에서는 PC 화면 전체가 축소돼 보이게 한다(device-width로 두면 레이아웃이 깨짐). 모바일 반응형을 만들면 device-width로 바꾼다.

## 원본에 없는 추가 수정 (새 zip 반영 시 다시 넣기)
- 나의 출결(main) '오늘의 공부 운세' 카드 뽑기 연출(원본은 누르면 0.45초 뒤집힘만): 타로 셔플 → 뒤집기, 약 2.3초.
  - 마크업: 버튼에 `class="fcBtn"`, 뒤 카드 2장 `fcBack1`·`fcBack2`, 앞 카드 `fcFront`(첫 자식으로 금빛 테두리 `.fcGlow`: 회전하는 conic-gradient + 안쪽 3px 덮개, 끝 자식으로 하얀 빛 `.fcFlash`), 결과 캐릭터 img `fcChar`. 뒤 카드 뒷면 무늬(원본은 단색): 둘 다 12px 점무늬(background-image radial-gradient) + 안쪽 7px 테두리선 + overflow hidden. 카드1(#D6DCF7)은 파란 계열로 가운데 별 18px와 모서리 작은 별 2개, 카드2(#9AA8EC)는 흰색 계열로 가운데 점선 원 + 달(앞 카드 아이콘과 같은 모양) 44px, 노란·흰 작은 별.
  - CSS(`<style>`): flipIn을 -90도 → 10도(70%) → 0도로(앞 카드가 90도까지 돈 걸 이어서 돌고 살짝 지나쳤다 멈춤), 0.5초. `fcSpin` 회전, 앞 카드 hover 시 3px 떠오름, `.fcFront > :not(.fcGlow):not(.fcFlash){position:relative}`(글자가 금빛 층 위에 오게).
  - 스크립트: draw → `drawCard()`. ① 셔플 1초(앞 카드도 같이 섞임: 앞 카드 왼쪽·카드2 오른쪽으로 104px 빠졌다가 가장 멀어진 순간 z-index를 바꿔 앞 카드가 맨 뒤로 → 가운데로 돌아옴 → 앞 카드 오른쪽·카드1 왼쪽으로 빠졌다가 앞 카드가 다시 맨 앞으로 → 제자리. z-index는 0.25·0.75 시점 setTimeout으로 바꿈) ② 기 모으기 0.58초(앞 카드 떠오르며 점점 세게 떨림, 금빛 테두리 켜짐) ③ 0.18초 하얀 빛 + rotateY 90도 ④ drawn → 별 반짝이 14개가 사방으로(`sparkle()`, body에 fixed 층으로 잠깐) + 캐릭터 통 튀어 오름. 구간별 easing(방향 바뀌는 순간 속도 0). 움직임 줄이기 설정이면 바로 결과. 연출 중 다시 눌러도 무시(fcBusy), unmount 때 타이머·반짝이 층 정리.
- 상단 메뉴 순서: 나의 학습 → 주간학습플래닝 → 학습 리포트(원본은 나의 학습 → 학습 리포트 → 주간학습플래닝). 6개 화면 GNB 모두 report·planning 링크 두 줄 순서를 바꾼다.
