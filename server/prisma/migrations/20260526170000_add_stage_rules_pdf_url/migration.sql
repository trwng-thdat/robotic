-- Add a single PDF URL slot used by all stage rules in the same group/table.
ALTER TABLE "stage_rules" ADD COLUMN IF NOT EXISTS "pdf_url" TEXT;
