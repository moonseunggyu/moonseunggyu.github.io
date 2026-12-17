# moonseunggyu.github.io

여러 웹 페이지 작업을 폴더별로 나눠 GitHub Pages로 올리는 저장소. 맨 위 주소(https://moonseunggyu.github.io/)는 아래 사이트로 가는 목차 페이지다.

## 사이트

| 폴더 | 주소 | 내용 | 규칙 |
|---|---|---|---|
| `lms/` | /lms/ | 미코스쿨 상상이상 LMS 1단계 화면 프로토타입 | lms/CLAUDE.md · lms/README.md |
| `selgong-students/` | /selgong-students/ | 자기주도학습센터 학생 화면 PC (나의 출결 · 배지 · 공지사항 · 학습 기록 · 학습 랭킹 · 주간학습플래닝) | selgong-students/CLAUDE.md |
| `study-notes/` | /study-notes/ | 나만의 학습노트 공모전 결과 QR 웹 (QR이 가리키는 주소, 바꾸지 말 것) | study-notes/CLAUDE.md |
| `ebs-essay/` | /ebs-essay/ | EBS 자기주도학습센터 우수 수기 공모전 랜딩 페이지 | (없음) |
| `mnd-mentoring/` | /mnd-mentoring/ | 2026 국방부 온라인 멘토링 참여 수기 공모전 결과 (메인 · 수기 읽기 · 슬라이드 보기) | mnd-mentoring/CLAUDE.md |

## 폴더 구조

```
/
├─ index.html          목차 페이지 (사이트 5개로 가는 링크)
├─ 404.html            없는 주소일 때. 폴더 정리 전 예전 주소를 새 주소로 넘겨 줌
│                        /main.dc.html 등 LMS 파일 · /reference/ · /assets/ · /ds/ → /lms/…
│                        /EBS/ → /ebs-essay/
├─ lms/                상상이상 LMS (화면 · GNB · Footer · ds/ · assets/ · reference/)
├─ selgong-students/   자기주도학습센터 학생 화면 (301.zip)
├─ study-notes/        학습노트 공모전 QR 웹 (201~203.zip)
├─ ebs-essay/          수기 공모전 랜딩 페이지 (예전 EBS/)
├─ mnd-mentoring/      국방부 멘토링 수기 공모전 결과 (601.zip)
├─ zip file/           디자인 툴에서 받은 원본 zip (커밋 안 함, .gitignore)
├─ .nojekyll           GitHub Pages가 _runtime 같은 밑줄 폴더를 무시하지 않게
└─ README.md · CLAUDE.md
```

## 공통 규칙
- 새 사이트는 맨 위에 영어 소문자 폴더를 하나 만들어 넣고, 폴더 안에 `index.html`(첫 화면으로 이동)과 `CLAUDE.md`(반영 규칙)를 둔다. 맨 위 `index.html` 목차와 이 README 표에도 추가한다.
- 폴더끼리 파일을 공유하지 않는다(각 폴더가 자기 런타임 · assets를 가진다).
- 파일명은 영어(URL에 한글 X).
- 이미 배포한 주소(특히 QR이 가리키는 /study-notes/)는 바꾸지 않는다. 바꿔야 하면 404.html에 넘겨 주기를 추가한다.
