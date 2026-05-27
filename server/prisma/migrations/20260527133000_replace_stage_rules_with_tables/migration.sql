DROP TABLE IF EXISTS "stage_rules";

CREATE TABLE "tables" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "name" VARCHAR(1) NOT NULL,
  "html" TEXT NOT NULL,
  "pdf_url" TEXT,

  CONSTRAINT "tables_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "idx_tables_name_lower_unique" ON "tables" (LOWER("name"));
