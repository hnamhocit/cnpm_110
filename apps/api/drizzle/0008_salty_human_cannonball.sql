CREATE SEQUENCE "public"."film_roll_code_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--> statement-breakpoint
CREATE TABLE "contest_registrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"contest_id" uuid NOT NULL,
	"category_id" uuid NOT NULL,
	"participant_id" uuid NOT NULL,
	"terms_accepted" boolean DEFAULT true NOT NULL,
	"registered_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "frame_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"roll_id" uuid NOT NULL,
	"frame_number" integer NOT NULL,
	"lens_id" uuid,
	"custom_lens_name" varchar(150),
	"focal_length_mm" integer,
	"aperture" varchar(15),
	"shutter_speed" varchar(20),
	"exposure_compensation" varchar(10),
	"filter_used" varchar(50),
	"location_name" varchar(255),
	"latitude" numeric(10, 7),
	"longitude" numeric(10, 7),
	"shot_at" timestamp with time zone,
	"scanned_image_asset_id" uuid,
	"notes" text,
	"is_deleted" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "frame_logs_number_positive" CHECK ("frame_logs"."frame_number" > 0)
);
--> statement-breakpoint
ALTER TABLE "film_rolls" DROP CONSTRAINT "film_rolls_iso_positive";--> statement-breakpoint
DROP INDEX "idx_film_rolls_user_id";--> statement-breakpoint
ALTER TABLE "film_rolls" ALTER COLUMN "format" SET DATA TYPE varchar(30);--> statement-breakpoint
ALTER TABLE "film_rolls" ALTER COLUMN "format" SET DEFAULT '135';--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "roll_code" varchar(50) DEFAULT 'ROLL-' || to_char(now() AT TIME ZONE 'UTC', 'YYYY') || '-' || lpad(nextval('film_roll_code_seq')::text, 4, '0') NOT NULL;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "film_stock_id" uuid;--> statement-breakpoint
ALTER TABLE "film_rolls" RENAME COLUMN "film_stock" TO "custom_film_name";--> statement-breakpoint
ALTER TABLE "film_rolls" RENAME COLUMN "iso" TO "iso_rated";--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "iso_shot" integer;--> statement-breakpoint
UPDATE "film_rolls" SET "iso_shot" = "iso_rated";--> statement-breakpoint
ALTER TABLE "film_rolls" ALTER COLUMN "iso_shot" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "camera_id" uuid;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "custom_camera_name" varchar(150);--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "lab_id" uuid;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "custom_lab_name" varchar(150);--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "dev_process" varchar(30) DEFAULT 'C-41' NOT NULL;--> statement-breakpoint
-- Legacy rows did not record a load date; retain their creation date as the migration fallback.
ALTER TABLE "film_rolls" ADD COLUMN "load_date" date;--> statement-breakpoint
UPDATE "film_rolls" SET "load_date" = ("created_at" AT TIME ZONE 'UTC')::date;--> statement-breakpoint
ALTER TABLE "film_rolls" ALTER COLUMN "load_date" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "dev_date" date;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "status" varchar(30) DEFAULT 'SHOOTING' NOT NULL;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "negative_proof_asset_id" uuid;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD COLUMN "is_deleted" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "contest_registrations" ADD CONSTRAINT "contest_registrations_contest_id_contests_id_fk" FOREIGN KEY ("contest_id") REFERENCES "public"."contests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contest_registrations" ADD CONSTRAINT "contest_registrations_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contest_registrations" ADD CONSTRAINT "contest_registrations_participant_id_users_id_fk" FOREIGN KEY ("participant_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "frame_logs" ADD CONSTRAINT "frame_logs_roll_id_film_rolls_id_fk" FOREIGN KEY ("roll_id") REFERENCES "public"."film_rolls"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "frame_logs" ADD CONSTRAINT "frame_logs_lens_id_lenses_id_fk" FOREIGN KEY ("lens_id") REFERENCES "public"."lenses"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_contest_registrations_contest_id" ON "contest_registrations" USING btree ("contest_id");--> statement-breakpoint
CREATE INDEX "idx_contest_registrations_participant_id" ON "contest_registrations" USING btree ("participant_id");--> statement-breakpoint
CREATE INDEX "idx_contest_registrations_category_id" ON "contest_registrations" USING btree ("category_id");--> statement-breakpoint
CREATE UNIQUE INDEX "uq_contest_registration_participant_category" ON "contest_registrations" USING btree ("contest_id","category_id","participant_id");--> statement-breakpoint
CREATE UNIQUE INDEX "uq_roll_frame_number" ON "frame_logs" USING btree ("roll_id","frame_number") WHERE "frame_logs"."is_deleted" = false;--> statement-breakpoint
CREATE INDEX "idx_frame_logs_roll_id" ON "frame_logs" USING btree ("roll_id");--> statement-breakpoint
ALTER TABLE "film_rolls" ADD CONSTRAINT "film_rolls_film_stock_id_film_stocks_id_fk" FOREIGN KEY ("film_stock_id") REFERENCES "public"."film_stocks"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD CONSTRAINT "film_rolls_camera_id_cameras_id_fk" FOREIGN KEY ("camera_id") REFERENCES "public"."cameras"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD CONSTRAINT "film_rolls_lab_id_film_labs_id_fk" FOREIGN KEY ("lab_id") REFERENCES "public"."film_labs"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "uq_film_rolls_roll_code" ON "film_rolls" USING btree ("roll_code") WHERE "film_rolls"."is_deleted" = false;--> statement-breakpoint
CREATE INDEX "idx_film_rolls_status" ON "film_rolls" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_film_rolls_user_id" ON "film_rolls" USING btree ("user_id") WHERE "film_rolls"."is_deleted" = false;--> statement-breakpoint
ALTER TABLE "film_rolls" ADD CONSTRAINT "film_rolls_iso_rated_positive" CHECK ("film_rolls"."iso_rated" > 0);--> statement-breakpoint
ALTER TABLE "film_rolls" ADD CONSTRAINT "film_rolls_iso_shot_positive" CHECK ("film_rolls"."iso_shot" > 0);--> statement-breakpoint
ALTER TABLE "film_rolls" ADD CONSTRAINT "film_rolls_status_enum" CHECK ("film_rolls"."status" IN ('SHOOTING', 'DEVELOPED', 'SCANNED', 'ARCHIVED'));