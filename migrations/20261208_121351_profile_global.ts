import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Hand-edited: drizzle generated DROP "resume" + CREATE "profile" (its rename prompt crashes),
// so this renames the table instead to keep the uploaded resume. New hero columns get the
// current site text as defaults, so the existing row is filled in.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "resume" RENAME TO "profile";
  ALTER TABLE "profile" RENAME CONSTRAINT "resume_file_id_resumes_id_fk" TO "profile_file_id_resumes_id_fk";
  ALTER INDEX "resume_file_idx" RENAME TO "profile_file_idx";
  ALTER TABLE "profile" ALTER COLUMN "file_id" DROP NOT NULL;
  ALTER TABLE "profile" ADD COLUMN "badge" varchar DEFAULT 'Senior frontend developer';
  ALTER TABLE "profile" ADD COLUMN "open_to_work" boolean DEFAULT true;
  ALTER TABLE "profile" ADD COLUMN "name" varchar DEFAULT 'Prapat';
  ALTER TABLE "profile" ADD COLUMN "description" varchar DEFAULT 'Senior Frontend Expert specializing in high-performance digital experiences. Engineering precision-grade interfaces with Next.js, Framer Motion, and scalable architecture. Over a decade of frontend leadership.';

  CREATE TABLE "profile_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );

  CREATE TABLE "profile_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );

  ALTER TABLE "profile_stack" ADD CONSTRAINT "profile_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile_stats" ADD CONSTRAINT "profile_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "profile_stack_order_idx" ON "profile_stack" USING btree ("_order");
  CREATE INDEX "profile_stack_parent_id_idx" ON "profile_stack" USING btree ("_parent_id");
  CREATE INDEX "profile_stats_order_idx" ON "profile_stats" USING btree ("_order");
  CREATE INDEX "profile_stats_parent_id_idx" ON "profile_stats" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // Restoring NOT NULL fails if the resume file was cleared; upload one first.
  await db.execute(sql`
  DROP TABLE "profile_stack" CASCADE;
  DROP TABLE "profile_stats" CASCADE;
  ALTER TABLE "profile" DROP COLUMN "badge";
  ALTER TABLE "profile" DROP COLUMN "open_to_work";
  ALTER TABLE "profile" DROP COLUMN "name";
  ALTER TABLE "profile" DROP COLUMN "description";
  ALTER TABLE "profile" ALTER COLUMN "file_id" SET NOT NULL;
  ALTER INDEX "profile_file_idx" RENAME TO "resume_file_idx";
  ALTER TABLE "profile" RENAME CONSTRAINT "profile_file_id_resumes_id_fk" TO "resume_file_id_resumes_id_fk";
  ALTER TABLE "profile" RENAME TO "resume";`)
}
