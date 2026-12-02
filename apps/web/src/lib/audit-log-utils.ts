import type { AuditLogQuery } from "@/types/audit-log";

export const ACTION_LABELS: Record<string, string> = {
  INSERT: "Tạo mới",
  CREATE: "Tạo mới",
  CREATED: "Tạo mới",
  ACCOUNT_CREATED: "Tạo tài khoản",
  ACCOUNT_STATUS: "Đổi trạng thái tài khoản",
  ACCOUNT_ROLE_CHANGED: "Đổi vai trò",
  PASSWORD_CHANGED: "Đổi mật khẩu",
  PASSWORD_RESET: "Đặt lại mật khẩu",
  PROFILE_UPDATED: "Cập nhật hồ sơ",
  UPDATE: "Cập nhật",
  UPDATED: "Cập nhật",
  DELETE: "Xóa",
  DELETED: "Xóa",
  SOFTDELETE: "Xóa mềm",
  APPROVE: "Phê duyệt",
  APPROVED: "Phê duyệt",
  APPROVE_FOR_JUDGING: "Duyệt vào chấm",
  REJECT: "Từ chối",
  REJECTED: "Từ chối",
  DISQUALIFY: "Loại bài",
  DISQUALIFIED: "Loại bài",
  REQUEST_PROOF: "Yêu cầu đối chứng",
  VERIFY_PROOF: "Xác minh đối chứng",
  OVERRIDE_AI_FLAG: "Ghi đè cảnh báo AI",
  FINALIZE: "Chốt",
  FINALIZED: "Chốt",
  PUBLISH: "Công bố",
  PUBLISHED: "Công bố",
  ARCHIVE: "Lưu trữ",
  ARCHIVED: "Lưu trữ",
  SUBMIT: "Nộp bài",
  SUBMITTED: "Nộp bài",
  MODERATE: "Kiểm duyệt",
  SCORE: "Chấm điểm",
  LOCK: "Khóa",
  LOCKED: "Khóa",
  UNLOCK: "Mở khóa",
  UNLOCKED: "Mở khóa",
  ASSIGN: "Phân công",
  ASSIGNED: "Phân công",
};

export const RESOURCE_LABELS: Record<string, string> = {
  CONTESTS: "Cuộc thi",
  CONTEST: "Cuộc thi",
  CATEGORIES: "Hạng mục",
  CATEGORY: "Hạng mục",
  SCORINGCRITERIA: "Tiêu chí",
  CRITERIA: "Tiêu chí",
  JUDGINGROUNDS: "Vòng chấm",
  JUDGINGROUND: "Vòng chấm",
  SUBMISSIONS: "Bài dự thi",
  SUBMISSION: "Bài dự thi",
  SUBMISSIONMODERATIONLOGS: "Nhật ký kiểm duyệt",
  MODERATIONLOG: "Nhật ký kiểm duyệt",
  SUBMISSIONAIANALYSES: "Nhật ký kiểm tra AI",
  AIVERIFICATIONLOG: "Nhật ký kiểm tra AI",
  EVALUATIONS: "Đánh giá của giám khảo",
  JUDGEEVALUATION: "Đánh giá của giám khảo",
  EVALUATIONSCORES: "Điểm đánh giá",
  EVALUATIONSCORE: "Điểm đánh giá",
  CONTESTPUBLICATIONS: "Công bố cuộc thi",
  CONTESTPUBLICATION: "Công bố cuộc thi",
  EXHIBITIONIMAGES: "Ảnh triển lãm",
  EXHIBITIONIMAGE: "Ảnh triển lãm",
  AWARD: "Giải thưởng",
  USER: "Người dùng",
  ROLE: "Vai trò",
  MASTERDATA: "Danh mục dùng chung",
};

export const AUDIT_RESOURCE_TYPE_OPTIONS = [
  { value: "", label: "Tất cả" },
  { value: "contests", label: "Cuộc thi" },
  { value: "categories", label: "Hạng mục" },
  { value: "scoring_criteria", label: "Tiêu chí" },
  { value: "judging_rounds", label: "Vòng chấm" },
  { value: "submissions", label: "Bài dự thi (hệ thống)" },
  { value: "submission_moderation_logs", label: "Nhật ký kiểm duyệt" },
  { value: "submission_ai_analyses", label: "Nhật ký kiểm tra AI" },
  { value: "evaluations", label: "Đánh giá của giám khảo" },
  { value: "evaluation_scores", label: "Điểm đánh giá" },
  { value: "contest_publications", label: "Công bố cuộc thi" },
  { value: "exhibition_images", label: "Ảnh triển lãm" },
  { value: "User", label: "Người dùng" },
  { value: "Submission", label: "Kiểm duyệt bài" },
] as const;

function lookupLabel(
  labels: Record<string, string>,
  value: string | null | undefined,
): string {
  if (typeof value !== "string") return "—";

  const trimmed = value.trim();
  if (!trimmed) return "—";

  const upper = trimmed.toUpperCase();
  if (labels[upper]) return labels[upper];

  const compact = upper.replace(/[^A-Z0-9]/g, "");
  if (labels[compact]) return labels[compact];

  const parts = upper.split(/[^A-Z0-9]+/).filter(Boolean);
  for (const part of parts) {
    if (labels[part]) return labels[part];
  }
  return trimmed;
}

export function formatAuditAction(value: string | null | undefined): string {
  return lookupLabel(ACTION_LABELS, value);
}

export function formatAuditResourceType(
  value: string | null | undefined,
): string {
  return lookupLabel(RESOURCE_LABELS, value);
}

function trimValue(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function validateAuditDateRange(
  from: string,
  to: string,
): string | null {
  return from && to && from > to
    ? "Thời gian bắt đầu phải trước thời gian kết thúc."
    : null;
}

export function normalizeAuditQuery(
  input: Partial<AuditLogQuery>,
): AuditLogQuery {
  const rawPage = input.page ?? 1;
  const rawLimit = input.limit ?? 20;
  const page = Number.isFinite(rawPage) ? Math.max(1, Math.floor(rawPage)) : 1;
  const limit = Number.isFinite(rawLimit)
    ? Math.min(100, Math.max(1, Math.floor(rawLimit)))
    : 20;

  const query: AuditLogQuery = { page, limit };
  const actorId = trimValue(input.actorId);
  const action = trimValue(input.action);
  const resourceType = trimValue(input.resourceType);
  const search = trimValue(input.search);
  const from = trimValue(input.from);
  const to = trimValue(input.to);

  if (actorId) query.actorId = actorId;
  if (action) query.action = action;
  if (resourceType) query.resourceType = resourceType;
  if (search) query.search = search;

  if (!validateAuditDateRange(from ?? "", to ?? "")) {
    if (from) query.from = from;
    if (to) query.to = to;
  }

  return query;
}

export function formatAuditValue(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "string") return value.trim() ? value : "—";
  if (typeof value === "object") {
    try {
      return JSON.stringify(value, null, 2) || "—";
    } catch {
      return String(value);
    }
  }
  const text = String(value);
  return text.length > 0 ? text : "—";
}

export function formatAuditDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleString("vi-VN");
}
