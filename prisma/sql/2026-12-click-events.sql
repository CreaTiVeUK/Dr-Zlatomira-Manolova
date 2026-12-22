-- Manual DDL for the anonymous call/Superdoc click counter (ClickEvent).
-- Apply via `psql $POSTGRES_URL_NON_POOLING -f prisma/sql/2026-12-click-events.sql`.
-- Idempotent. Until it is applied, /api/track-click swallows the insert error.

BEGIN;

CREATE TABLE IF NOT EXISTS "ClickEvent" (
  "id" TEXT NOT NULL,
  "event" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "path" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ClickEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "ClickEvent_createdAt_idx" ON "ClickEvent" ("createdAt");

COMMIT;
