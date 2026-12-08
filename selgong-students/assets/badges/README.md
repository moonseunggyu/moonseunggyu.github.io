# 배지·칭호 SVG (개발 전달용)

화면 코드(`badges.dc.html`)에 SVG·CSS로 그려져 있던 모양을 파일로 뽑은 것. 색·모양은 화면과 같다.

## 주간 배지 (9개, 128×128, 투명 배경)
| 파일 | 의미 |
|---|---|
| `weekly-attendance.svg` / `-locked` | 이번 주 개근 (획득 / 미획득 회색) |
| `weekly-time-5h.svg`, `-10h`, `-15h` / `weekly-time-locked.svg` | 주간 학습 시간 5·10·15시간 (미획득 회색 1종) |
| `weekly-rank-top30.svg`, `-top10` / `weekly-rank-locked.svg` | 센터 순위 상위 30%·10% (미획득 회색 1종) |

## 칭호 칩 (15종 × 획득/미획득 = 30개, 높이 30px)
파일명 `title-<영문이름>.svg`(획득), `title-<영문이름>-locked.svg`(미획득 회색). 폭은 글자 길이에 맞춰 다르다.
sprout-learner 새싹 학습러 · steady-learner 꾸준한 학습러 · footprint-collector 발자국 수집가 · perfect-attendance-king 개근왕 · seat-keeper 자리 지킴이 · immersed 몰입러 · longrun-learner 롱런 학습러 · focus-master 집중의 달인 · study-artisan 학습 장인 · plan-king 계획왕 · goal-hunter 목표 사냥꾼 · steady-planner 꾸준한 계획러 · perfect-week 완벽한 한 주 · podium-regular 시상대 단골 · center-ace 센터 에이스

## 알아 둘 것
- 칭호 글자는 `<text>`(Pretendard, 없으면 맑은 고딕 등)로 들어 있다. 글자 폭은 Pretendard 기준이라 다른 글꼴이면 칩 안에서 조금 어긋날 수 있다. 정확히 쓰려면 글꼴을 같이 쓰거나, 칩 모양만 쓰고 글자는 서버 칭호 이름을 HTML로 얹는다.
- 칩 안쪽 위쪽의 얇은 흰 윤곽(inset shadow)은 SVG에 넣지 않았다.
- 칭호 이름·획득 조건이 바뀌면 이 파일들도 다시 뽑아야 한다(화면 코드의 TC 값이 원본).
