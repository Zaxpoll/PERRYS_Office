# 페리스 비서실 (perris-office)

가상 회사 **페리스**의 실시간 공동작업 비서실입니다. 사장(오세철)과 총괄(오이지)이 같은 화면을 보며 회의실·작업실·조직현황·사내 메모를 함께 씁니다.

- 사이트: https://zaxpoll.github.io/perris-office/
- 데이터: Supabase (Postgres + Realtime)

## 구조

| 탭 | 내용 |
| --- | --- |
| 오피스 맵 | 클레이 3D 사무실 배경 위에 사장·총괄·7개 팀 아바타, 구역 라벨(대회의실·지휘실·라운지), 최신 대화 말풍선. 팀/구역 클릭 시 회의실 채널로 이동 |
| 회의실 | 전사 대회의실 / 지휘실 / 팀별 채널, 발신자 선택(사장·총괄·팀 피클) |
| 작업실 | 업무 등록·상태 변경(대기/진행중/검토요청/완료)·우선순위·담당팀 |
| 조직·현황 | 사장 → 총괄 → 산하 팀, 피클 합류 시뮬레이션(토큰 발급), 새 팀 추가 |
| 사내 메모 | 전사/팀 단위 메모 작성·수정·삭제 |

## 데이터 테이블

`settings` · `teams` · `messages` · `tasks` · `memos` — 모두 RLS 활성, 테스트용 `anon` 전체 허용 정책이 걸려 있고 `supabase_realtime` publication에 등록되어 있습니다.

## 앱 설치(PWA)

크롬(안드로이드)·엣지(PC)에서는 주소창 옆 설치 아이콘 또는 화면 상단 **[앱 설치]** 버튼으로 홈 화면에 추가하면 주소창 없는 앱처럼 실행됩니다.
아이폰·아이패드는 Safari 공유 → **홈 화면에 추가**.

| 파일 | 역할 |
| --- | --- |
| `manifest.webmanifest` | 이름·시작 주소(`/PERRYS_Office/`)·standalone·테마/배경색·아이콘 |
| `sw.js` | 서비스 워커. Network-First, Supabase(`*.supabase.co`) 요청은 캐시 금지 |
| `icons/` | `icon-192` / `icon-512` / `icon-maskable-512` / `apple-touch-icon`(180) / `favicon-32` |

캐시는 `sw.js`의 `CACHE` 버전 문자열(`perris-office-…`)로 관리합니다. 배포 후 화면이 예전 상태로 보이면 이 값을 올려 푸시하면 됩니다.

## 참고

- 정적 호스팅(GitHub Pages) + Supabase JS v2(CDN)만 사용합니다. 빌드 과정은 없습니다.
- 오피스 맵 배경 이미지는 `assets/office-map-bg.jpg` (1672×941, 캐릭터·텍스트 없는 빈 사무실 일러스트)입니다.
- anon 키는 공개되어도 되는 키이며, 접근 범위는 RLS 정책이 결정합니다.
