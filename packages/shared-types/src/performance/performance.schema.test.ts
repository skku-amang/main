import { describe, expect, it } from "vitest"
import { UpdatePerformanceSchema } from "./update-performance.schema"

const parse = (data: Record<string, unknown>) =>
  UpdatePerformanceSchema.safeParse(data)

describe.each(["youtubePlaylistUrl", "instagramPostUrl"])("%s", (key) => {
  it("http·https 주소를 받는다", () => {
    const url = "https://youtu.be/I8xfNP2_sus?list=PLOaTo0hr14hM"
    expect(parse({ [key]: url }).data?.[key as "youtubePlaylistUrl"]).toBe(url)
  })

  it("javascript: 주소는 거절한다", () => {
    expect(parse({ [key]: "javascript:alert(1)" }).success).toBe(false)
  })

  it("주소가 아닌 글자는 거절한다", () => {
    expect(parse({ [key]: "PLOaTo0hr14hM" }).success).toBe(false)
  })

  it("빈 문자열은 링크를 지우는 것으로 보고 null로 바꾼다", () => {
    expect(parse({ [key]: "" }).data?.[key as "youtubePlaylistUrl"]).toBeNull()
  })
})

describe("category", () => {
  it("정해진 구분만 받는다", () => {
    expect(parse({ category: "VACATION" }).success).toBe(true)
    expect(parse({ category: "FESTIVAL" }).success).toBe(false)
  })
})
