-- CreateTable
CREATE TABLE "TrendSnapshot" (
    "id" TEXT NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'serpapi',
    "geo" TEXT NOT NULL,
    "hours" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "fetchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "trendCount" INTEGER NOT NULL,

    CONSTRAINT "TrendSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrendRecord" (
    "id" TEXT NOT NULL,
    "snapshotId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL,
    "query" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "searchVolume" INTEGER,
    "increasePercentage" INTEGER,
    "categories" JSONB NOT NULL,
    "relatedQueries" JSONB NOT NULL,
    "trendLink" TEXT,
    "newsLink" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TrendRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TrendSnapshot_fetchedAt_idx" ON "TrendSnapshot"("fetchedAt");

-- CreateIndex
CREATE INDEX "TrendSnapshot_geo_category_fetchedAt_idx" ON "TrendSnapshot"("geo", "category", "fetchedAt");

-- CreateIndex
CREATE INDEX "TrendRecord_snapshotId_rank_idx" ON "TrendRecord"("snapshotId", "rank");

-- CreateIndex
CREATE INDEX "TrendRecord_query_idx" ON "TrendRecord"("query");

-- CreateIndex
CREATE INDEX "TrendRecord_query_createdAt_idx" ON "TrendRecord"("query", "createdAt");

-- AddForeignKey
ALTER TABLE "TrendRecord" ADD CONSTRAINT "TrendRecord_snapshotId_fkey" FOREIGN KEY ("snapshotId") REFERENCES "TrendSnapshot"("id") ON DELETE CASCADE ON UPDATE CASCADE;
