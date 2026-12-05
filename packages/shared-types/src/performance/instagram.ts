const INSTAGRAM_HOSTNAMES = new Set(["www.instagram.com", "instagram.com"])

// /p/<code>, /reel/<code>, 그리고 계정 이름이 앞에 붙은 /<계정>/p/<code>
const POST_PATH_REGEX = /^\/(?:[A-Za-z0-9._]+\/)?(?:p|reel)\/[A-Za-z0-9_-]+\/?$/

/** Zod용 인스타그램 게시물(릴스 포함) URL 검증 함수 */
export function isValidInstagramPostUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    return (
      parsed.protocol === "https:" &&
      INSTAGRAM_HOSTNAMES.has(parsed.hostname) &&
      POST_PATH_REGEX.test(parsed.pathname)
    )
  } catch {
    return false
  }
}
