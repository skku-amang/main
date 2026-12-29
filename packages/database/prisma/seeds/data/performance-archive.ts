import type { PerformanceCategory } from "../../../generated/prisma"

// 홈페이지가 생기기 전 공연 기록 (유튜브 재생목록·인스타 공지에서 모음, #975).
// 시각을 못 찾으면 한국 시각 00:00으로 넣었다 (시작은 그날, 끝은 다음날). 화면엔 '미확인' (isUnknownPerformanceTime).
export type ArchivePerformance = {
  name: string
  category: PerformanceCategory
  startAt: string
  endAt: string
  location: string | null
  description: string | null
  youtubePlaylistUrl: string | null
  instagramPostUrl: string | null
}

export const PERFORMANCE_ARCHIVE: ArchivePerformance[] = [
  {
    name: "2013년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2013-11-30T00:00:00+09:00",
    endAt: "2013-12-01T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1CsiYWnEX1bF9oqaW_SfCF",
    instagramPostUrl: null
  },
  {
    name: "2014 cafe Lodge",
    category: "CAMPUS_EVENT",
    startAt: "2014-06-26T00:00:00+09:00",
    endAt: "2014-06-27T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3d_qp8JPs6e9tvFHl65xof",
    instagramPostUrl: null
  },
  {
    name: "2014년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2014-11-29T00:00:00+09:00",
    endAt: "2014-11-30T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3JPiySKk9KgrXDvmwHehOc",
    instagramPostUrl: null
  },
  {
    name: "2015 새터 공연",
    category: "CAMPUS_EVENT",
    startAt: "2015-02-28T00:00:00+09:00",
    endAt: "2015-03-01T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1uX5KSas69FPYpJUHZzJXs",
    instagramPostUrl: null
  },
  {
    name: "2015 cafe Lodge (봄)",
    category: "CAMPUS_EVENT",
    startAt: "2015-04-07T00:00:00+09:00",
    endAt: "2015-04-08T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2JBjLMcRv_UNARD9j_tXxv",
    instagramPostUrl: null
  },
  {
    name: "2015 대동제",
    category: "CAMPUS_EVENT",
    startAt: "2015-05-14T00:00:00+09:00",
    endAt: "2015-05-15T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd26BQJfnHd6HGRZfvzyPLqP",
    instagramPostUrl: null
  },
  {
    name: "2015 성락연",
    category: "CAMPUS_EVENT",
    startAt: "2015-06-05T00:00:00+09:00",
    endAt: "2015-06-06T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1OUkBVyjAME3_vTZWNq2fm",
    instagramPostUrl: null
  },
  {
    name: "2015 cafe Lodge (가을)",
    category: "CAMPUS_EVENT",
    startAt: "2015-09-21T00:00:00+09:00",
    endAt: "2015-09-22T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1b7qNfZJhqn4FCepKht6Yp",
    instagramPostUrl: null
  },
  {
    name: "2015 정보통신대학의 날",
    category: "CAMPUS_EVENT",
    startAt: "2015-10-28T00:00:00+09:00",
    endAt: "2015-10-29T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0qdynR1fNSuxkdRiOX9Kyc",
    instagramPostUrl: null
  },
  {
    name: "2015 패밀리 콘서트",
    category: "CAMPUS_EVENT",
    startAt: "2015-10-31T00:00:00+09:00",
    endAt: "2015-11-01T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1gidc83WIj0U_U2aSM5inI",
    instagramPostUrl: null
  },
  {
    name: "2015년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2015-11-28T00:00:00+09:00",
    endAt: "2015-11-29T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0juv6TyIR-VvYWSaypMCWs",
    instagramPostUrl: null
  },
  {
    name: "2016 새터 공연",
    category: "CAMPUS_EVENT",
    startAt: "2016-02-27T00:00:00+09:00",
    endAt: "2016-02-28T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2E17aUvwvgzZKMaIXPXtou",
    instagramPostUrl: null
  },
  {
    name: "2016 전자전기 MT",
    category: "CAMPUS_EVENT",
    startAt: "2016-03-25T00:00:00+09:00",
    endAt: "2016-03-26T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2peTynxpyurDNcselGl0Gt",
    instagramPostUrl: null
  },
  {
    name: "2016 대동제",
    category: "CAMPUS_EVENT",
    startAt: "2016-05-11T00:00:00+09:00",
    endAt: "2016-05-12T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3aZB1r2M0qrBfk_MEiC-4S",
    instagramPostUrl: null
  },
  {
    name: "2016 2학기 축제공연",
    category: "CAMPUS_EVENT",
    startAt: "2016-09-21T00:00:00+09:00",
    endAt: "2016-09-22T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1xBd1uLWyhc_t0RLFIcUuy",
    instagramPostUrl: null
  },
  {
    name: "2016년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2016-11-26T00:00:00+09:00",
    endAt: "2016-11-27T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0HOP9QWHeYp31wkZUZFkEV",
    instagramPostUrl: null
  },
  {
    name: "2017 정보통신대학 새터",
    category: "CAMPUS_EVENT",
    startAt: "2017-02-28T00:00:00+09:00",
    endAt: "2017-03-01T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3tWSFtwoCW1UmQgSQyuoYl",
    instagramPostUrl: null
  },
  {
    name: "2017 해오름제",
    category: "CAMPUS_EVENT",
    startAt: "2017-03-21T00:00:00+09:00",
    endAt: "2017-03-22T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2a9iVJFxYUXd_6OuVGeWnh",
    instagramPostUrl: null
  },
  {
    name: "2017 전자전기 MT",
    category: "CAMPUS_EVENT",
    startAt: "2017-03-24T00:00:00+09:00",
    endAt: "2017-03-25T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1pJQOfJAl1oIJPXtJDpHz4",
    instagramPostUrl: null
  },
  {
    name: "2017 대동제",
    category: "CAMPUS_EVENT",
    startAt: "2017-05-25T00:00:00+09:00",
    endAt: "2017-05-26T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0F0VDVXI8ME_ILgEi7t8ey",
    instagramPostUrl: null
  },
  {
    name: "2017 홈커밍데이",
    category: "CAMPUS_EVENT",
    startAt: "2017-05-27T00:00:00+09:00",
    endAt: "2017-05-28T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0195QCPSiyV1cd4uSX_25R",
    instagramPostUrl: null
  },
  {
    name: "2017 아망&크립스 연합공연",
    category: "VACATION",
    startAt: "2017-08-13T00:00:00+09:00",
    endAt: "2017-08-14T00:00:00+09:00",
    location: null,
    description: "함께한 동아리: 크립스",
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd032YeaywGLZ-l0XO1CirW6",
    instagramPostUrl: null
  },
  {
    name: "2017년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2017-11-25T00:00:00+09:00",
    endAt: "2017-11-26T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2nBdBxBzFrzlzfy-bLQTvy",
    instagramPostUrl: null
  },
  {
    name: "2018 정통대 새터",
    category: "CAMPUS_EVENT",
    startAt: "2018-02-28T00:00:00+09:00",
    endAt: "2018-03-01T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2018 해오름제",
    category: "CAMPUS_EVENT",
    startAt: "2018-03-23T00:00:00+09:00",
    endAt: "2018-03-24T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2018 대동제",
    category: "CAMPUS_EVENT",
    startAt: "2018-05-18T00:00:00+09:00",
    endAt: "2018-05-19T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2018년 1학기 정기공연",
    category: "REGULAR",
    startAt: "2018-05-26T00:00:00+09:00",
    endAt: "2018-05-27T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1eNIfoKmLFdIi4-ZG1OmC8",
    instagramPostUrl: null
  },
  {
    name: "2018 청춘제",
    category: "CAMPUS_EVENT",
    startAt: "2018-10-04T00:00:00+09:00",
    endAt: "2018-10-05T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1pf4iwnqm1_j1Pws0z2pCk",
    instagramPostUrl: null
  },
  {
    name: "2018년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2018-11-24T00:00:00+09:00",
    endAt: "2018-11-25T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0evVWeHiQ1N7EAs_fdM06N",
    instagramPostUrl: null
  },
  {
    name: "2019 새터 공연",
    category: "CAMPUS_EVENT",
    startAt: "2019-02-27T00:00:00+09:00",
    endAt: "2019-02-28T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd204zg1Y7J-wEgPlbnxhnBs",
    instagramPostUrl: null
  },
  {
    name: "2019 해오름제",
    category: "CAMPUS_EVENT",
    startAt: "2019-03-22T00:00:00+09:00",
    endAt: "2019-03-23T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2yDq_ilYp2ByPPpAV1TCiu",
    instagramPostUrl: null
  },
  {
    name: "2019 대동제",
    category: "CAMPUS_EVENT",
    startAt: "2019-05-24T00:00:00+09:00",
    endAt: "2019-05-25T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2019년 1학기 정기공연",
    category: "REGULAR",
    startAt: "2019-05-25T00:00:00+09:00",
    endAt: "2019-05-26T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2lsGO97ejmiEd9vNDSDyp-",
    instagramPostUrl: null
  },
  {
    name: "2019 아망 드링킹콘서트",
    category: "VACATION",
    startAt: "2019-09-28T17:30:00+09:00",
    endAt: "2019-09-29T00:00:00+09:00",
    location: "신촌 세시봉",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/B23rFY0h1sB/"
  },
  {
    name: "2019 정보통신대학의 날",
    category: "CAMPUS_EVENT",
    startAt: "2019-10-02T19:00:00+09:00",
    endAt: "2019-10-02T19:30:00+09:00",
    location: "제1공학관",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/B3GxjahB5Ku/"
  },
  {
    name: "2019년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2019-11-23T19:00:00+09:00",
    endAt: "2019-11-24T00:00:00+09:00",
    location: "공연하닭 (낙성대역 5번 출구)",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/B5ESHwLlOsh/"
  },
  {
    name: "2021년 1학기 정기공연 (온라인)",
    category: "REGULAR",
    startAt: "2021-06-19T18:00:00+09:00",
    endAt: "2021-06-20T00:00:00+09:00",
    location: "온라인",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/CQF5u47D6l4/"
  },
  {
    name: "2021년 2학기 정기공연 (온라인)",
    category: "REGULAR",
    startAt: "2021-12-12T18:00:00+09:00",
    endAt: "2021-12-13T00:00:00+09:00",
    location: "온라인",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/CXQwrplvd8r/"
  },
  {
    name: "2022 전자전기 OT 공연",
    category: "CAMPUS_EVENT",
    startAt: "2022-02-14T00:00:00+09:00",
    endAt: "2022-02-15T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2022년 1학기 정기공연",
    category: "REGULAR",
    startAt: "2022-05-07T17:00:00+09:00",
    endAt: "2022-05-08T00:00:00+09:00",
    location: "홍대 합정 라디오가가",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1R0i8FAzeQXojUBGqxaged",
    instagramPostUrl: "https://www.instagram.com/p/CdJA0OyvIdi/"
  },
  {
    name: "2022 여름 연합공연",
    category: "VACATION",
    startAt: "2022-07-31T00:00:00+09:00",
    endAt: "2022-08-01T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2022 ESKARA",
    category: "CAMPUS_EVENT",
    startAt: "2022-09-30T00:00:00+09:00",
    endAt: "2022-10-01T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2022년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2022-11-19T17:00:00+09:00",
    endAt: "2022-11-20T00:00:00+09:00",
    location: "공간쉼플 (성대역 3번 출구)",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/Ck8nn5gvdi0/"
  },
  {
    name: "2023 아망 겨울공연",
    category: "VACATION",
    startAt: "2023-02-11T16:30:00+09:00",
    endAt: "2023-02-12T00:00:00+09:00",
    location: "수원 클럽 주크박스",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/CoXahmCv24R/"
  },
  {
    name: "2023 성균제 (대동제)",
    category: "CAMPUS_EVENT",
    startAt: "2023-05-03T00:00:00+09:00",
    endAt: "2023-05-04T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3vAvrMFilcG2s22Sjz62fl",
    instagramPostUrl: null
  },
  {
    name: "2023년 1학기 정기공연",
    category: "REGULAR",
    startAt: "2023-05-13T17:00:00+09:00",
    endAt: "2023-05-14T00:00:00+09:00",
    location: "수원 윤아트홀",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3uM3NS8U9ze9P4LCj6bLsg",
    instagramPostUrl: "https://www.instagram.com/p/CsGABaHPpcl/"
  },
  {
    name: "2023 율진 여름 연합공연",
    category: "VACATION",
    startAt: "2023-07-15T00:00:00+09:00",
    endAt: "2023-07-16T00:00:00+09:00",
    location: "홍대 우주정거장",
    description: "함께한 동아리: 화려한혈통",
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1_Px0yWPWxc1sKnJyxz_eA",
    instagramPostUrl: "https://www.instagram.com/p/Cuom87GL3Bi/"
  },
  {
    name: "2023 아망 OB 미니 콘서트",
    category: "OTHER",
    startAt: "2023-07-22T17:00:00+09:00",
    endAt: "2023-07-23T00:00:00+09:00",
    location: "신촌 몽향",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/CuMoh2lrMDJ/"
  },
  {
    name: "2023 건학기념제 ESKARA",
    category: "CAMPUS_EVENT",
    startAt: "2023-09-13T00:00:00+09:00",
    endAt: "2023-09-14T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2zK2JfBz4emxFeF1hiBEGe",
    instagramPostUrl: null
  },
  {
    name: "2023 정보통신대학의 날",
    category: "CAMPUS_EVENT",
    startAt: "2023-09-21T19:30:00+09:00",
    endAt: "2023-09-22T00:00:00+09:00",
    location: "1공학관 중앙정원",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/CxcZxMqvAfK/"
  },
  {
    name: "2023년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2023-11-11T17:00:00+09:00",
    endAt: "2023-11-12T00:00:00+09:00",
    location: "홍대 우주정거장",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3zsKwUslmBScY3sfjz_pzY",
    instagramPostUrl: "https://www.instagram.com/p/CzLjttILwuF/"
  },
  {
    name: "2024 아망 Power Old Boy 겨울 공연",
    category: "OTHER",
    startAt: "2024-02-03T17:00:00+09:00",
    endAt: "2024-02-04T00:00:00+09:00",
    location: "신촌 몽향",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/C2hML7wvLPK/"
  },
  {
    name: "2024 아망으로 모여락 연합공연",
    category: "VACATION",
    startAt: "2024-02-18T17:00:00+09:00",
    endAt: "2024-02-19T00:00:00+09:00",
    location: "홍대 라이브홀 롤러코스터",
    description: "함께한 동아리: 모여락",
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0o0bRlOOrznpKrAqGg7toJ",
    instagramPostUrl: "https://www.instagram.com/p/C3XaKqAPfQ9/"
  },
  {
    name: "2024 해오름제",
    category: "CAMPUS_EVENT",
    startAt: "2024-03-29T00:00:00+09:00",
    endAt: "2024-03-30T00:00:00+09:00",
    location: "삼성학술정보관",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3SKt1uwlBWRVd_Frz-s3G4",
    instagramPostUrl: null
  },
  {
    name: "2024 북피크닉 공연",
    category: "CAMPUS_EVENT",
    startAt: "2024-05-10T12:00:00+09:00",
    endAt: "2024-05-10T13:30:00+09:00",
    location: "삼성학술정보관 앞 잔디광장",
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: "https://www.instagram.com/p/C6tF36hvb4p/"
  },
  {
    name: "2024년 1학기 정기공연",
    category: "REGULAR",
    startAt: "2024-05-11T17:00:00+09:00",
    endAt: "2024-05-12T00:00:00+09:00",
    location: "홍대 라이브홀 롤러코스터",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2irtsi5uMr9uWQxQYWlIrZ",
    instagramPostUrl: "https://www.instagram.com/p/C6oP3uZvwO3/"
  },
  {
    name: "2024 대동제",
    category: "CAMPUS_EVENT",
    startAt: "2024-05-16T00:00:00+09:00",
    endAt: "2024-05-17T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1ZsuPN86987zY37LVijh5-",
    instagramPostUrl: null
  },
  {
    name: "2024 아망 여름방학공연",
    category: "VACATION",
    startAt: "2024-08-11T17:00:00+09:00",
    endAt: "2024-08-11T20:00:00+09:00",
    location: "홍대 우주정거장",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0sBd_DEarjhFTWfJbNC0WA",
    instagramPostUrl: "https://www.instagram.com/p/C-P6zOWPUlc/"
  },
  {
    name: "2024년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2024-11-17T17:00:00+09:00",
    endAt: "2024-11-18T00:00:00+09:00",
    location: "락교 라이브펍 (강남)",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd33uzE3jlMEofeX2WE7IL0a",
    instagramPostUrl: "https://www.instagram.com/p/DCMh7DnhJQg/"
  },
  {
    name: "2025 소망 겨울 연합공연",
    category: "VACATION",
    startAt: "2025-02-22T17:00:00+09:00",
    endAt: "2025-02-23T00:00:00+09:00",
    location: "청춘예찬",
    description: "함께한 동아리: 소리사랑",
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0GaNaB1yqg8HhWWynrxxii",
    instagramPostUrl: "https://www.instagram.com/p/DGKomHBxQKc/"
  },
  {
    name: "2025 해오름제",
    category: "CAMPUS_EVENT",
    startAt: "2025-03-28T00:00:00+09:00",
    endAt: "2025-03-29T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2HPLCj1wi4hX2lFEkqHNeV",
    instagramPostUrl: null
  },
  {
    name: "2025년 1학기 정기공연",
    category: "REGULAR",
    startAt: "2025-05-10T18:00:00+09:00",
    endAt: "2025-05-11T00:00:00+09:00",
    location: "스페이스 한강",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1Y8poXMX5_4rbtzmAnDNq4",
    instagramPostUrl: "https://www.instagram.com/p/DJRa2CxPpQk/"
  },
  {
    name: "2025 대동제",
    category: "CAMPUS_EVENT",
    startAt: "2025-05-15T00:00:00+09:00",
    endAt: "2025-05-16T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2FjQhvn93FDpQy-To897I0",
    instagramPostUrl: null
  },
  {
    name: "2025 아망 여름방학공연",
    category: "VACATION",
    startAt: "2025-08-24T17:00:00+09:00",
    endAt: "2025-08-25T00:00:00+09:00",
    location: "공연장 우무지",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd3FQAvMhsaFI9nYNjnOP8Nl",
    instagramPostUrl: "https://www.instagram.com/p/DNZ919YRelB/"
  },
  {
    name: "2025 성균융합원의 날",
    category: "CAMPUS_EVENT",
    startAt: "2025-11-07T00:00:00+09:00",
    endAt: "2025-11-08T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd0Qzo-5zOoUowKZ45LzsOCR",
    instagramPostUrl: null
  },
  {
    name: "2025년 2학기 정기공연",
    category: "REGULAR",
    startAt: "2025-11-09T17:00:00+09:00",
    endAt: "2025-11-10T00:00:00+09:00",
    location: "홍대 스윙홀",
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd06hsSgyfB9AMf8K87gxul8",
    instagramPostUrl: "https://www.instagram.com/p/DQqu88dEpua/"
  },
  {
    name: "2026 모여락 X 아망 겨울방학 공연",
    category: "VACATION",
    startAt: "2026-02-08T17:00:00+09:00",
    endAt: "2026-02-09T00:00:00+09:00",
    location: "디앤디 라이브공연장",
    description: "함께한 동아리: 모여락",
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd1okVN3cGArx4YWRAkVscn5",
    instagramPostUrl: "https://www.instagram.com/p/DUSIJAnEfx3/"
  },
  {
    name: "2026 정통대 새로배움터",
    category: "CAMPUS_EVENT",
    startAt: "2026-02-27T00:00:00+09:00",
    endAt: "2026-02-28T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl:
      "https://www.youtube.com/playlist?list=PLrLPPXoZOFd2_7MWvTjaXrxZtK3t9hjAQ",
    instagramPostUrl: null
  },
  {
    name: "2026 해오름제",
    category: "CAMPUS_EVENT",
    startAt: "2026-03-27T00:00:00+09:00",
    endAt: "2026-03-28T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: null,
    instagramPostUrl: null
  },
  {
    name: "2026 K.A.M. 여름방학 공연",
    category: "VACATION",
    startAt: "2026-07-30T17:00:00+09:00",
    endAt: "2026-07-31T00:00:00+09:00",
    location: "플렉스 3호점",
    description: "함께한 동아리: 끼르까랑·민들레 (경희대)",
    youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLPQZQyRUhxgI",
    instagramPostUrl: "https://www.instagram.com/p/DbKVR7xkdxQ/"
  },
  {
    name: "2026 아망 X 악의꽃 여름방학 공연",
    category: "VACATION",
    startAt: "2026-08-15T17:00:00+09:00",
    endAt: "2026-08-16T00:00:00+09:00",
    location: "복합문화공간 몽향",
    description: "함께한 동아리: 악의꽃",
    youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLQ0N-jqTEPf0",
    instagramPostUrl: "https://www.instagram.com/p/Dbx1CGUGmEv/"
  },
  {
    name: "2026 SHINROCK X AMANG X M.Y.ROCK 여름방학 공연",
    category: "VACATION",
    startAt: "2026-08-29T16:30:00+09:00",
    endAt: "2026-08-30T00:00:00+09:00",
    location: "홍대 클럽 FF",
    description: "함께한 동아리: SHINROCK·M.Y.ROCK",
    youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLVDwvvnalCzE",
    instagramPostUrl: "https://www.instagram.com/p/DciZkC8kW5U/"
  },
  {
    name: "2026 정보통신대학의 날",
    category: "CAMPUS_EVENT",
    startAt: "2026-09-17T00:00:00+09:00",
    endAt: "2026-09-18T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLFpv1X5zrj2w",
    instagramPostUrl: null
  },
  {
    name: "2026 성균융합원의 날",
    category: "CAMPUS_EVENT",
    startAt: "2026-11-02T00:00:00+09:00",
    endAt: "2026-11-03T00:00:00+09:00",
    location: null,
    description: null,
    youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLfQmwbmJyWHc",
    instagramPostUrl: null
  }
]

// 테스트용 공연·팀 seed가 아카이브를 건드리지 않도록 거를 때 쓴다
export const NOT_ARCHIVE = {
  name: { notIn: PERFORMANCE_ARCHIVE.map((p) => p.name) }
}
