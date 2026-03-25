-- AddGroupToStageRules
-- Drop old unique constraint if exists (handled by Prisma)
ALTER TABLE "stage_rules" DROP CONSTRAINT IF EXISTS "stage_rules_stage_key";

-- Add group column
ALTER TABLE "stage_rules" ADD COLUMN "group" TEXT NOT NULL DEFAULT 'A';

-- Create new unique constraint on (stage, group)
ALTER TABLE "stage_rules" ADD CONSTRAINT "idx_stage_group_unique" UNIQUE ("stage", "group");
