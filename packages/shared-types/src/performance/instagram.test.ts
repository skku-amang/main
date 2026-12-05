import { describe, expect, it } from "vitest"
import { isValidInstagramPostUrl } from "./instagram"

describe("isValidInstagramPostUrl", () => {
  it.each([
    "https://www.instagram.com/p/DQqu88dEpua/",
    "https://instagram.com/p/DQqu88dEpua",
    "https://www.instagram.com/skku_amang/p/DQqu88dEpua/?img_index=1",
    "https://www.instagram.com/reel/C-SjX79SsbP/"
  ])("게시물·릴스 주소를 받는다: %s", (url) => {
    expect(isValidInstagramPostUrl(url)).toBe(true)
  })

  it.each([
    ["프로필 주소", "https://www.instagram.com/skku_amang/"],
    ["다른 사이트", "https://example.com/p/DQqu88dEpua/"],
    ["http", "http://www.instagram.com/p/DQqu88dEpua/"],
    ["URL 아님", "DQqu88dEpua"]
  ])("%s는 거절한다", (_, url) => {
    expect(isValidInstagramPostUrl(url)).toBe(false)
  })
})
