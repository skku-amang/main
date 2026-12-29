import { Performance, PerformanceCategory, Prisma } from "@repo/database"
import { publicUserSelector } from "../user/user.types"

export type { Performance }

export const PERFORMANCE_CATEGORY_LABEL: Record<PerformanceCategory, string> = {
  REGULAR: "정기공연",
  VACATION: "방학·연합공연",
  CAMPUS_EVENT: "학교 행사",
  OTHER: "그 밖의 공연"
}

/**
 * 기록을 못 찾은 공연 시각은 한국 시각 00:00으로 넣는다 (시작은 그날, 끝은 다음날 00:00).
 * 한국 시각 00:00 = UTC 15:00
 */
export const isUnknownPerformanceTime = (date: Date) =>
  date.getUTCHours() === 15 && date.getUTCMinutes() === 0

export const performanceFindOneInclude = {
  teams: {
    include: {
      teamSessions: true,
      leader: {
        select: publicUserSelector
      }
    }
  }
} satisfies Prisma.PerformanceInclude

type PerformanceWithTeamLeaders = Prisma.PerformanceGetPayload<{
  include: typeof performanceFindOneInclude
}>

export type PerformanceDetail = Omit<PerformanceWithTeamLeaders, "teams"> & {
  teams: (PerformanceWithTeamLeaders["teams"][number] & {
    membersHidden?: boolean
  })[]
}

export const performanceTeamsInclude = {
  teams: {
    include: {
      teamSessions: {
        include: {
          session: true,
          members: {
            include: {
              user: {
                select: publicUserSelector
              }
            },
            orderBy: { index: "asc" }
          }
        }
      },
      leader: { select: publicUserSelector }
    }
  }
} satisfies Prisma.PerformanceInclude

type PerformanceWithTeams = Prisma.PerformanceGetPayload<{
  include: typeof performanceTeamsInclude
}>

export type PerformanceTeamsList = (PerformanceWithTeams["teams"][number] & {
  membersHidden?: boolean
})[]

export const PERFORMANCE_STAGES = [
  "PREPARING",
  "RECRUITING",
  "SUBMISSION",
  "EVALUATION",
  "DECISION",
  "LINEUP",
  "DONE"
] as const

export type PerformanceStage = (typeof PERFORMANCE_STAGES)[number]

export const PERFORMANCE_STAGE_LABEL: Record<PerformanceStage, string> = {
  PREPARING: "준비",
  RECRUITING: "팀 모집",
  SUBMISSION: "제출",
  EVALUATION: "피드백",
  DECISION: "집계",
  LINEUP: "공연 준비",
  DONE: "종료"
}

export type PerformanceSchedule = Pick<
  Performance,
  | "recruitStartAt"
  | "recruitEndAt"
  | "feedbackStartAt"
  | "feedbackEndAt"
  | "decidedAt"
  | "endAt"
>

const reached = (at: Date | null, now: Date) => at !== null && now >= at

/**
 * 공연 진행 단계 — 저장하지 않고 날짜에서 계산한다.
 * 날짜가 비어 있으면 그 단계로 넘어가지 않고, 공연 종료가 지나면 무조건 DONE.
 * recruitingPerformanceWhere와 같은 규칙을 유지해야 한다.
 */
export const getPerformanceStage = (
  p: PerformanceSchedule,
  now: Date = new Date()
): PerformanceStage => {
  if (reached(p.endAt, now)) return "DONE"
  if (p.decidedAt) return "LINEUP"
  if (reached(p.feedbackEndAt, now)) return "DECISION"
  if (reached(p.feedbackStartAt, now)) return "EVALUATION"
  if (reached(p.recruitEndAt, now)) return "SUBMISSION"
  if (reached(p.recruitStartAt, now)) return "RECRUITING"
  return "PREPARING"
}

/** 팀이 확정된 뒤 결과 공개 전까지 — 운영진·본인 팀이 아니면 그 공연 팀의 팀원을 가린다 (설계 5.2) */
export const isMemberMaskedStage = (stage: PerformanceStage) =>
  stage === "SUBMISSION" || stage === "EVALUATION" || stage === "DECISION"

export const isPerformanceRecruiting = (
  p: PerformanceSchedule,
  now: Date = new Date()
) => getPerformanceStage(p, now) === "RECRUITING"

/** 팀 구성(멤버·정원·팀장·삭제)을 바꿀 수 있는 단계 */
export const isTeamRosterOpen = (stage: PerformanceStage) =>
  stage === "RECRUITING"

/** 팀 내용(곡 정보·이름·설명·사진)을 바꿀 수 있는 단계 */
export const isTeamContentOpen = (stage: PerformanceStage) =>
  stage === "RECRUITING" || stage === "SUBMISSION"

export const recruitingPerformanceWhere = (now: Date = new Date()) =>
  ({
    recruitStartAt: { lte: now },
    decidedAt: null,
    AND: [
      { OR: [{ recruitEndAt: null }, { recruitEndAt: { gt: now } }] },
      { OR: [{ feedbackStartAt: null }, { feedbackStartAt: { gt: now } }] },
      { OR: [{ feedbackEndAt: null }, { feedbackEndAt: { gt: now } }] },
      { OR: [{ endAt: null }, { endAt: { gt: now } }] }
    ]
  }) satisfies Prisma.PerformanceWhereInput
