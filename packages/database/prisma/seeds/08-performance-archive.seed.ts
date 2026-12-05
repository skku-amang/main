import { PrismaClient } from "../../generated/prisma"
import { PERFORMANCE_ARCHIVE } from "./data/performance-archive"

// 팀 seed 뒤에 돌려야 지난 공연에 가짜 팀이 붙지 않는다
export const seedPerformanceArchive = async (prisma: PrismaClient) => {
  const existingNames = new Set(
    (await prisma.performance.findMany({ select: { name: true } })).map(
      (p) => p.name
    )
  )
  const missing = PERFORMANCE_ARCHIVE.filter((p) => !existingNames.has(p.name))
  if (missing.length === 0) {
    console.log("Performance archive already seeded, skipping.")
    return
  }

  console.log(`Seeding performance archive (${missing.length})...`)
  await prisma.performance.createMany({
    data: missing.map((p) => ({
      ...p,
      startAt: new Date(p.startAt),
      endAt: new Date(p.endAt)
    }))
  })
}
