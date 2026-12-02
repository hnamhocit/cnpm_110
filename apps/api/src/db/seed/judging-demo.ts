import { eq, sql } from "drizzle-orm";
import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";
import { dirname } from "node:path";
import { env } from "../../config/env";
import { startJudgingRound } from "../../services/judging-rounds";
import { getAssignedSubmissions } from "../../services/judge.service";
import { db, pool } from "../index";
import { categories, contestJudges, contestRegistrations, contests, filmMetadata, filmRolls, frameLogs, judgingRounds, scoringCriteria, submissions, submissionModerationLogs, users, roles, userRoles } from "../schema";

export const judgingDemoId = "de000000-0000-4000-8000-000000000001";
const id = (n: number) => `de000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

/** UC-14–16/22/24–25/29–38; BR-05/06/07/08/12/13/15/20/21/22/23.
 * Explicit manual fixture: simulated scans/proofs, no AI or real verification claims.
 * Repeated runs preserve scoring, rounds, accounts and all existing application data.
 */
export async function seedJudgingDemo() {
  if (env.nodeEnv === "production" || !["localhost", "127.0.0.1", "[::1]"].includes(new URL(env.databaseUrl).hostname)) {
    throw new Error("Judging demo requires a local non-production database");
  }
  const emails = ["organizer.test@example.com", "lifecycle.j1@example.com", "lifecycle.j2@example.com", "participant.test@example.com", ...[2, 3, 4, 5].map(n => `participant.demo${n}@example.com`)];
  const accountIds: string[] = [];
  for (const [i, email] of emails.entries()) {
    const [account] = await db.select().from(users).where(eq(users.email, email));
    const roleName = i === 0 ? "Organizer" : i < 3 ? "Judge" : "Participant";
    if (!account?.isActive) throw new Error(`Missing active account: ${email}; run normal application seed first`);
    const memberships = await db.select({ name: roles.name }).from(userRoles).innerJoin(roles, eq(roles.id, userRoles.roleId)).where(eq(userRoles.userId, account.id));
    if (memberships.length !== 1 || memberships[0].name !== roleName) throw new Error(`Unexpected role: ${email}`);
    accountIds.push(account.id);
  }
  await db.transaction(async tx => {
    await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext('cinegen:seed:judging-demo'))`);
    const [existing] = await tx.select().from(contests).where(eq(contests.id, judgingDemoId));
    if (existing) return;
    const now = Date.now();
    const at = (days: number) => new Date(now + days * 86400000);
    const source: string[] = [];
    for await (const file of new Bun.Glob("uploads/submissions/**/*.jpg").scan(".")) {
      const m = await sharp(file).metadata();
      if ((m.width ?? 0) >= 2000 && (m.height ?? 0) >= 2000) source.push(file);
      if (source.length === 5) break;
    }
    if (source.length < 5) throw new Error("Need five existing local high-resolution demo scans");
    await tx.insert(contests).values({ id: judgingDemoId, name: "CINEGEN · Test chấm thi 5 → 3", createdBy: accountIds[0], status: "UNDER_REVIEW", description: "Fixture kiểm thử thủ công. Ảnh và đối chứng là dữ liệu mô phỏng, không phải tác phẩm hoặc âm bản đã xác thực thực tế.", rules: "Hai giám khảo chấm độc lập theo bốn tiêu chí; sơ khảo chọn ba bài, chung khảo xếp hạng theo điểm vòng cuối.", startAt: at(-14), endAt: at(-3), judgingStartAt: at(-2), judgingDeadlineAt: at(30), publishedAt: at(31), rounds: [{name: "R1 · Sơ khảo", order: 1, advanceCount: 3}, {name: "R2 · Chung khảo", order: 2, advanceCount: null}] });
    await tx.insert(categories).values({ id: id(2), contestId: judgingDemoId, name: "Ảnh phim · Chấm thử", requireNegativeProof: true });
    await tx.insert(scoringCriteria).values(["Bố cục", "Ánh sáng", "Chất cảm phim", "Thông điệp & cảm xúc"].map((name, i) => ({ categoryId: id(2), name, weight: "0.2500", maxScore: "10.00", sortOrder: i + 1 })));
    await tx.insert(judgingRounds).values([{ id: id(3), name: "R1 · Sơ khảo", position: 1, startAt: at(-2), deadlineAt: at(14), advanceCount: 3 }, { id: id(4), name: "R2 · Chung khảo", position: 2, startAt: at(15), deadlineAt: at(30), advanceCount: null }].map(r => ({ ...r, contestId: judgingDemoId, requiredJudges: 2 })));
    await tx.insert(contestJudges).values([id(3), id(4)].flatMap(roundId => accountIds.slice(1, 3).map(judgeId => ({ contestId: judgingDemoId, categoryId: id(2), roundId, judgeId, assignedBy: accountIds[0] }))));
    for (const [i, participantId] of accountIds.slice(3).entries()) {
      const scan = `submissions/${participantId}/${id(10 + i)}.jpg`;
      const proof = `proofs/${participantId}/${id(10 + i)}.jpg`;
      // Reuse existing local fixture bytes; no dependency on an external photo URL.
      for (const key of [scan, proof]) {
        await mkdir(dirname(`uploads/${key}`), { recursive: true });
        await copyFile(source[i]!, `uploads/${key}`);
      }
      const meta = await sharp(`uploads/${scan}`).metadata();
      await tx.insert(contestRegistrations).values({ contestId: judgingDemoId, categoryId: id(2), participantId, termsAccepted: true, registeredAt: at(-10) });
      await tx.insert(filmRolls).values({ id: id(20 + i), userId: participantId, customFilmName: "Kodak Portra 400", format: "135", isoRated: 400, isoShot: 400, customCameraName: "Nikon FM2", customLabName: "Lab demo", loadDate: at(-20).toISOString().slice(0,10), devDate: at(-16).toISOString().slice(0,10), status: "SCANNED" });
      await tx.insert(frameLogs).values({ rollId: id(20 + i), frameNumber: 1, customLensName: "Nikkor 50mm f/1.8", aperture: "f/5.6", shutterSpeed: "1/250s", locationName: "Việt Nam · Demo" });
      await tx.insert(submissions).values({ id: id(10 + i), contestId: judgingDemoId, categoryId: id(2), participantId, title: `Tác phẩm chấm thử ${i + 1}`, description: "Dữ liệu mô phỏng để kiểm thử chấm điểm.", imageOriginalPath: scan, negativeProofPath: proof, proofType: "contact_sheet", proofVerifiedAt: at(-3), proofVerifiedBy: accountIds[0], status: "APPROVED", width: meta.width, height: meta.height, fileSizeBytes: BigInt(Bun.file(`uploads/${scan}`).size), createdAt: at(-5) });
      await tx.insert(filmMetadata).values({ submissionId: id(10 + i), filmBrand: "Kodak", filmStock: "Portra 400", filmFormat: "135", isoRated: 400, isoShot: 400, cameraBody: "Nikon FM2", lens: "Nikkor 50mm f/1.8", rollId: id(20 + i), frameNumber: "1", devLabName: "Lab demo", devChemistry: "C-41", scannerModel: "Noritsu HS-1800" });
      await tx.insert(submissionModerationLogs).values({ submissionId: id(10 + i), moderatorId: accountIds[0], action: "APPROVE_FOR_JUDGING", reason: "SEED DEMO: giả lập duyệt bài và xác minh đối chứng để test; file đối chứng tái sử dụng ảnh scan, không phải âm bản thật.", previousStatus: "PROOF_SUBMITTED", newStatus: "APPROVED" });
    }
  });
  // Use the real service to populate R1 entries and open judging. Never reopen it on rerun.
  const [round] = await db.select().from(judgingRounds).where(eq(judgingRounds.id, id(3)));
  if (!round.startedAt) await startJudgingRound(judgingDemoId, accountIds[0]!, id(3));
  console.log(`[Seed] Contest ${judgingDemoId}`);
  for (const judge of accountIds.slice(1,3)) console.log(`[Verify] Judge ${judge}: ${(await getAssignedSubmissions(judge)).filter(s => s.contestId === judgingDemoId).length} active submissions`);
  console.log("[Seed] Reused accounts:", emails.join(", "));
}

if (import.meta.main) {
  try { await seedJudgingDemo(); } finally { await pool.end(); }
}
