-- CreateEnum
CREATE TYPE "PerformanceCategory" AS ENUM ('REGULAR', 'VACATION', 'CAMPUS_EVENT', 'OTHER');

-- AlterTable
ALTER TABLE "performances" ADD COLUMN     "category" "PerformanceCategory" NOT NULL DEFAULT 'REGULAR',
ADD COLUMN     "instagramPostUrl" TEXT,
ADD COLUMN     "isEndTimeUnknown" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isStartTimeUnknown" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "youtubePlaylistUrl" TEXT;
