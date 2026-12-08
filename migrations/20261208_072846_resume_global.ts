import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "profile" RENAME TO "resume";
  ALTER TABLE "resume" RENAME COLUMN "resume_id" TO "file_id";
  ALTER TABLE "resume" DROP CONSTRAINT "profile_resume_id_resumes_id_fk";
  
  DROP INDEX "profile_resume_idx";
  ALTER TABLE "resume" ADD CONSTRAINT "resume_file_id_resumes_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."resumes"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "resume_file_idx" ON "resume" USING btree ("file_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "resume" RENAME TO "profile";
  ALTER TABLE "profile" RENAME COLUMN "file_id" TO "resume_id";
  ALTER TABLE "profile" DROP CONSTRAINT "resume_file_id_resumes_id_fk";
  
  DROP INDEX "resume_file_idx";
  ALTER TABLE "profile" ADD CONSTRAINT "profile_resume_id_resumes_id_fk" FOREIGN KEY ("resume_id") REFERENCES "public"."resumes"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "profile_resume_idx" ON "profile" USING btree ("resume_id");`)
}
