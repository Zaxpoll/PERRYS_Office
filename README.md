# 페리스 비서실 (perris-office)

가상 회사 **페리스**의 실시간 공동작업 비서실입니다. 사장(오세철)과 총괄(오이지)이 같은 화면을 보며 회의실·작업실·조직현황·사내 메모를 함께 씁니다.

- 사이트: https://zaxpoll.github.io/perris-office/
- 데이터: Supabase (Postgres + Realtime)

## 구조

| 탭 | 내용 |
| --- | --- |
| 회의실 | 전사 대회의실 / 지휘실 / 팀별 채널, 발신자 선택(사장·총괄·팀 피클) |
| 작업실 | 업무 등록·상태 변경(대기/진행중/검토요청/완료)·우선순위·담당팀 |
| 조직·현황 | 사장 → 총괄 → 산하 팀, 피클 합류 시뮬레이션(토큰 발급), 새 팀 추가 |
| 사내 메모 | 전사/팀 단위 메모 작성·수정·삭제 |

## 데이터 테이블

`settings` · `teams` · `messages` · `tasks` · `memos` — 모두 RLS 활성, 테스트용 `anon` 전체 허용 정책이 걸려 있고 `supabase_realtime` publication에 등록되어 있습니다.

## 참고

- 정적 호스팅(GitHub Pages) + Supabase JS v2(CDN)만 사용합니다. 빌드 과정은 없습니다.
- anon 키는 공개되어도 되는 키이며, 접근 범위는 RLS 정책이 결정합니다.
