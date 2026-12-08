import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_layers" AS ENUM('frontend', 'backend', 'database', 'infra', 'testing');
  CREATE TYPE "public"."enum_profile_socials_platform" AS ENUM('github', 'linkedin', 'email', 'x', 'website');
  CREATE TABLE "projects_layers" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_projects_layers",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "profile_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_profile_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  ALTER TABLE "profile" ADD COLUMN "availability_note" varchar;
  ALTER TABLE "profile" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "profile" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "profile" ADD COLUMN "featured_project_id" integer;
  ALTER TABLE "projects_layers" ADD CONSTRAINT "projects_layers_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile_socials" ADD CONSTRAINT "profile_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_layers_order_idx" ON "projects_layers" USING btree ("order");
  CREATE INDEX "projects_layers_parent_idx" ON "projects_layers" USING btree ("parent_id");
  CREATE INDEX "profile_socials_order_idx" ON "profile_socials" USING btree ("_order");
  CREATE INDEX "profile_socials_parent_id_idx" ON "profile_socials" USING btree ("_parent_id");
  ALTER TABLE "profile" ADD CONSTRAINT "profile_featured_project_id_projects_id_fk" FOREIGN KEY ("featured_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "profile_featured_project_idx" ON "profile" USING btree ("featured_project_id");
  -- Supabase: deny-all for the Data API like every other table (Payload connects as postgres).
  ALTER TABLE "projects_layers" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile_socials" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile_stack" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile_stats" ENABLE ROW LEVEL SECURITY;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile_socials" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "projects_layers" CASCADE;
  DROP TABLE "profile_socials" CASCADE;
  ALTER TABLE "profile" DROP CONSTRAINT "profile_featured_project_id_projects_id_fk";
  
  DROP INDEX "profile_featured_project_idx";
  ALTER TABLE "profile" DROP COLUMN "availability_note";
  ALTER TABLE "profile" DROP COLUMN "cta_label";
  ALTER TABLE "profile" DROP COLUMN "cta_href";
  ALTER TABLE "profile" DROP COLUMN "featured_project_id";
  DROP TYPE "public"."enum_projects_layers";
  DROP TYPE "public"."enum_profile_socials_platform";`)
}
