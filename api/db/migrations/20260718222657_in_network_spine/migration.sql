-- CreateTable
CREATE TABLE "StateTransition" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "payerApplicationId" TEXT NOT NULL,
    "fromState" TEXT NOT NULL,
    "event" TEXT NOT NULL,
    "toState" TEXT NOT NULL,
    "simDay" INTEGER NOT NULL,
    "actor" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StateTransition_payerApplicationId_fkey" FOREIGN KEY ("payerApplicationId") REFERENCES "PayerApplication" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "EvalRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "approvalItemId" TEXT NOT NULL,
    "surface" TEXT NOT NULL,
    "agentOutputJson" TEXT NOT NULL,
    "correctedJson" TEXT NOT NULL,
    "reasonCode" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "EvalRecord_approvalItemId_fkey" FOREIGN KEY ("approvalItemId") REFERENCES "ApprovalItem" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ScheduledEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "payerApplicationId" TEXT NOT NULL,
    "atSimDay" INTEGER NOT NULL,
    "event" TEXT NOT NULL,
    "payloadJson" TEXT NOT NULL DEFAULT '{}',
    "fired" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ScheduledEvent_payerApplicationId_fkey" FOREIGN KEY ("payerApplicationId") REFERENCES "PayerApplication" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ChatMessage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "practiceId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ChatMessage_practiceId_fkey" FOREIGN KEY ("practiceId") REFERENCES "Practice" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ApprovalItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "practiceId" TEXT NOT NULL,
    "agentSlug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "evidence" TEXT NOT NULL,
    "confidence" INTEGER NOT NULL,
    "priority" TEXT NOT NULL DEFAULT 'NORMAL',
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "dueAt" DATETIME,
    "touchId" TEXT,
    "cardType" TEXT NOT NULL DEFAULT 'setup',
    "minutesEst" INTEGER NOT NULL DEFAULT 5,
    "payloadJson" TEXT NOT NULL DEFAULT '{}',
    "decision" TEXT,
    "decidedAtDay" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ApprovalItem_practiceId_fkey" FOREIGN KEY ("practiceId") REFERENCES "Practice" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_ApprovalItem" ("agentSlug", "confidence", "createdAt", "dueAt", "evidence", "id", "practiceId", "priority", "status", "summary", "title", "updatedAt") SELECT "agentSlug", "confidence", "createdAt", "dueAt", "evidence", "id", "practiceId", "priority", "status", "summary", "title", "updatedAt" FROM "ApprovalItem";
DROP TABLE "ApprovalItem";
ALTER TABLE "new_ApprovalItem" RENAME TO "ApprovalItem";
CREATE INDEX "ApprovalItem_practiceId_status_priority_idx" ON "ApprovalItem"("practiceId", "status", "priority");
CREATE TABLE "new_PayerApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "practiceId" TEXT NOT NULL,
    "payerName" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "statusLabel" TEXT NOT NULL,
    "daysInState" INTEGER NOT NULL DEFAULT 0,
    "expectedDays" INTEGER NOT NULL,
    "nextAction" TEXT NOT NULL,
    "needsAttention" BOOLEAN NOT NULL DEFAULT false,
    "effectiveDate" DATETIME,
    "slaType" TEXT NOT NULL DEFAULT 'informational',
    "slaCredentialDays" INTEGER,
    "slaLoadDays" INTEGER,
    "submittedAtDay" INTEGER,
    "artifactJson" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "PayerApplication_practiceId_fkey" FOREIGN KEY ("practiceId") REFERENCES "Practice" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_PayerApplication" ("createdAt", "daysInState", "effectiveDate", "expectedDays", "id", "needsAttention", "nextAction", "payerName", "practiceId", "state", "statusLabel", "updatedAt") SELECT "createdAt", "daysInState", "effectiveDate", "expectedDays", "id", "needsAttention", "nextAction", "payerName", "practiceId", "state", "statusLabel", "updatedAt" FROM "PayerApplication";
DROP TABLE "PayerApplication";
ALTER TABLE "new_PayerApplication" RENAME TO "PayerApplication";
CREATE INDEX "PayerApplication_practiceId_needsAttention_idx" ON "PayerApplication"("practiceId", "needsAttention");
CREATE UNIQUE INDEX "PayerApplication_practiceId_payerName_key" ON "PayerApplication"("practiceId", "payerName");
CREATE TABLE "new_Practice" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "ownerName" TEXT NOT NULL,
    "specialty" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "launchPhase" TEXT NOT NULL DEFAULT 'FOUNDATION',
    "daysToTarget" INTEGER NOT NULL DEFAULT 120,
    "simDay" INTEGER NOT NULL DEFAULT 0,
    "graphJson" TEXT NOT NULL DEFAULT '{}',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Practice" ("createdAt", "daysToTarget", "id", "launchPhase", "location", "name", "ownerName", "specialty", "updatedAt") SELECT "createdAt", "daysToTarget", "id", "launchPhase", "location", "name", "ownerName", "specialty", "updatedAt" FROM "Practice";
DROP TABLE "Practice";
ALTER TABLE "new_Practice" RENAME TO "Practice";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "StateTransition_payerApplicationId_createdAt_idx" ON "StateTransition"("payerApplicationId", "createdAt");

-- CreateIndex
CREATE INDEX "EvalRecord_approvalItemId_createdAt_idx" ON "EvalRecord"("approvalItemId", "createdAt");

-- CreateIndex
CREATE INDEX "ScheduledEvent_payerApplicationId_atSimDay_fired_idx" ON "ScheduledEvent"("payerApplicationId", "atSimDay", "fired");

-- CreateIndex
CREATE INDEX "ChatMessage_practiceId_createdAt_idx" ON "ChatMessage"("practiceId", "createdAt");
