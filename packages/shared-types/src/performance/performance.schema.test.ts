import { describe, expect, it } from "vitest"
import { UpdatePerformanceSchema } from "./update-performance.schema"

const parsePlaylist = (youtubePlaylistUrl: unknown) =>
  UpdatePerformanceSchema.safeParse({ youtubePlaylistUrl })

describe("youtubePlaylistUrl", () => {
  it("유튜브 재생목록 주소를 받는다", () => {
    const url = "https://www.youtube.com/playlist?list=PLOaTo0hr14hM"
    expect(parsePlaylist(url).data?.youtubePlaylistUrl).toBe(url)
  })

  it("재생목록이 아닌 영상 주소는 거절한다", () => {
    expect(
      parsePlaylist("https://www.youtube.com/watch?v=J9leUoU96KU").success
    ).toBe(false)
  })

  it("빈 문자열은 링크를 지우는 것으로 보고 null로 바꾼다", () => {
    expect(parsePlaylist("").data?.youtubePlaylistUrl).toBeNull()
  })

  it("null은 그대로 받는다", () => {
    expect(parsePlaylist(null).data?.youtubePlaylistUrl).toBeNull()
  })
})

const parse = (data: Record<string, unknown>) =>
  UpdatePerformanceSchema.safeParse(data)

describe("instagramPostUrl", () => {
  it("인스타 게시물 주소를 받는다", () => {
    const url = "https://www.instagram.com/p/DQqu88dEpua/"
    expect(parse({ instagramPostUrl: url }).data?.instagramPostUrl).toBe(url)
  })

  it("프로필 주소는 거절한다", () => {
    expect(
      parse({ instagramPostUrl: "https://www.instagram.com/skku_amang/" })
        .success
    ).toBe(false)
  })

  it("빈 문자열은 null로 바꾼다", () => {
    expect(parse({ instagramPostUrl: "" }).data?.instagramPostUrl).toBeNull()
  })
})

describe("category", () => {
  it("정해진 구분만 받는다", () => {
    expect(parse({ category: "VACATION" }).success).toBe(true)
    expect(parse({ category: "FESTIVAL" }).success).toBe(false)
  })
})
