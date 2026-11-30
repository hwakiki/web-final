# 내가 원하는 영화

- 한 줄 소개 : TMDB 영화 목록·검색·상세와 KOBIS 일별 박스오피스를 한곳에서 살펴보는 웹 보드
- 만든 사람 : 황규영(hwakiki)
- 사이트 주소 : https://hwakiki.github.io/web-final/
- 저장소 주소 : https://github.com/hwakiki/web-final
- Velog 글 : https://velog.io/@hwakiki/...
- 키 관리 : 키는 `keys.js`에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | `index.html`, `board.js`, `board.css` | 상영 중 영화 카드 목록, 검색, 정렬, 찜 및 찜 모두 지우기 |
| 박스오피스 | `boxoffice.html`, `boxoffice.js`, `boxoffice.css` | 어제 기준 KOBIS 일별 박스오피스 순위, 관객수, 순위 변동, TMDB 포스터 매칭 |
| 상세 | `detail.html`, `detail.js`, `detail.css` | 선택한 영화의 상세 정보(장르, 상영시간, 태그라인, 줄거리 등) |
| 플러스원 | `pages/hwakiki/` | 추가 API 연동 페이지 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB | `https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR` | `TMDB_KEY` | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | `https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD` | `KOBIS_KEY` | 박스오피스 |
| (플러스원 API) | | | | 플러스원 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | `index.html` 접속 시 상영 중 영화 카드 렌더링 확인 |
| 2 요청을 바꾸는 검색 | 완성 | 검색창에 제목 입력 후 Enter로 `search/movie` 결과 확인 |
| 3 정렬 2가지 | 완성 | 정렬 선택 상자에서 평점순, 최신 개봉순, 제목 가나다순 변경 확인 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 영화 카드 클릭 후 `detail.html?id=...`에서 장르, 상영시간, 태그라인 확인 |
| 5 찜과 찜 모두 지우기 | 완성 | 하트 버튼으로 찜 토글/개수 반영 및 '찜 모두 지우기' 버튼 동작 확인 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | `boxoffice.html`에서 어제 박스오피스 순위 및 TMDB 포스터 매칭 확인 |
| 플러스원 페이지(키가 필요한 API) | | |
| 도전 과제(했다면 이름) | | |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| | |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| | | |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")
- 2026-11, 기말 프로젝트 보드·상세·박스오피스·고지·README 코드 작성 및 오류 수정 요청, 코드 초안 제공 및 반영, `config.js`, `keys.js`, `index.html`, `board.js`, `detail.html`, `detail.js`, `boxoffice.js`, `about.html`, `README.md`