CREATE TABLE "register_requests" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),

  CONSTRAINT "register_requests_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "idx_register_requests_email" ON "register_requests"("email");
