import { describe, expect, it } from "bun:test";

import {
  buildAuditLogParams,
  normalizeAuditLogItem,
  unwrapAuditLogPage,
} from "@/lib/audit-log-api";

describe("audit-log-api normalization", () => {
  it("maps backend entity fields to the web audit log shape", () => {
    const item = normalizeAuditLogItem({
      id: "log-1",
      actorId: "user-1",
      actorName: "Nguyễn Văn A",
      actorEmail: "a@example.com",
      action: "CREATE",
      entityType: "CONTEST",
      entityId: "contest-1",
      beforeData: { status: "DRAFT" },
      afterData: { status: "OPEN" },
      reason: "Mở nộp bài",
      createdAt: "2026-11-27T00:00:00.000Z",
    });

    expect(item).toEqual({
      id: "log-1",
      actorId: "user-1",
      actorName: "Nguyễn Văn A",
      actorEmail: "a@example.com",
      action: "CREATE",
      resourceType: "CONTEST",
      resourceId: "contest-1",
      oldValue: { status: "DRAFT" },
      newValue: { status: "OPEN" },
      reason: "Mở nộp bài",
      ipAddress: null,
      createdAt: "2026-11-27T00:00:00.000Z",
    });
  });

  it("keeps resourceType/resourceId when the API already uses web field names", () => {
    const item = normalizeAuditLogItem({
      id: "log-2",
      action: "APPROVE",
      resourceType: "SUBMISSION",
      resourceId: "submission-1",
      oldValue: null,
      newValue: { status: "APPROVED" },
      createdAt: "2026-11-27T00:00:00.000Z",
    });

    expect(item?.resourceType).toBe("SUBMISSION");
    expect(item?.resourceId).toBe("submission-1");
    expect(item?.oldValue).toBeNull();
    expect(item?.newValue).toEqual({ status: "APPROVED" });
  });

  it("unwraps backend meta pagination and drops invalid rows", () => {
    const page = unwrapAuditLogPage(
      {
        items: [
          {
            id: "log-1",
            action: "CREATE",
            entityType: "CONTEST",
            entityId: "contest-1",
            createdAt: "2026-11-27T00:00:00.000Z",
          },
          { action: "CREATE" },
        ],
        meta: {
          page: 2,
          limit: 20,
          total: 45,
          total_pages: 3,
        },
      },
      { page: 1, limit: 20 },
    );

    expect(page.items).toHaveLength(1);
    expect(page).toMatchObject({
      page: 2,
      limit: 20,
      total: 45,
      totalPages: 3,
    });
  });

  it("normalizes array payloads using the fallback query", () => {
    const page = unwrapAuditLogPage(
      [
        {
          id: "log-1",
          action: "UPDATE",
          resourceType: "USER",
          createdAt: "2026-11-27T00:00:00.000Z",
        },
      ],
      { page: 2, limit: 10 },
    );

    expect(page.items).toHaveLength(1);
    expect(page).toMatchObject({ page: 2, limit: 10, total: 1, totalPages: 1 });
  });

  it("builds backend query params with entityType and inclusive date bounds", () => {
    const params = buildAuditLogParams({
      resourceType: "submissions",
      from: "2026-11-01",
      to: "2026-11-27",
      page: 2,
      limit: 20,
    });

    expect(params.entityType).toBe("submissions");
    expect(params.from).toBe(new Date("2026-11-01T00:00:00").toISOString());
    expect(params.to).toBe(
      new Date("2026-11-27T23:59:59.999").toISOString(),
    );
    expect(params).not.toHaveProperty("resourceType");
    expect(params).not.toHaveProperty("resourceId");
  });

  it("keeps ISO timestamps unchanged when building query params", () => {
    const from = "2026-11-01T00:00:00.000Z";
    const to = "2026-11-27T23:59:59.999Z";
    const params = buildAuditLogParams({
      from,
      to,
      page: 1,
      limit: 20,
    });

    expect(params.from).toBe(from);
    expect(params.to).toBe(to);
  });
});
