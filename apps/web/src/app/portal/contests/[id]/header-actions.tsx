"use client";

import {
  Award,
  ChevronDown,
  ClipboardCheck,
  Copy,
  ExternalLink,
  Film,
  Images,
  Layers,
  Settings,
  Settings2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ContestStatusActions } from "./status-actions";

type ContestHeaderActionsProps = {
  contestId: string;
  currentStatus: string;
  resultsPublished: boolean;
};

export function ContestHeaderActions({
  contestId,
  currentStatus,
  resultsPublished,
}: ContestHeaderActionsProps) {
  return (
    <div className="flex w-full items-center gap-2 sm:w-auto sm:shrink-0">
      <ContestStatusActions
        contestId={contestId}
        currentStatus={currentStatus}
      />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="default" className="text-xs">
            <Settings2 className="w-3.5 h-3.5" />
            Quản lý
            <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuLabel>Quản lý cuộc thi</DropdownMenuLabel>

          <DropdownMenuItem asChild>
            <Link href={`/portal/contests/${contestId}/submissions`}>
              <Film /> Quản lý bài dự thi
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/portal/contests/scoreboard?contestId=${contestId}`}>
              <Layers /> Bảng điểm
            </Link>
          </DropdownMenuItem>
          {resultsPublished && (
            <>
              <DropdownMenuItem asChild>
                <Link href={`/contests/${contestId}/results?from=portal`}>
                  <Award /> Kết quả chính thức
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/portal/contests/${contestId}/exhibitions`}>
                  <Images /> Triển lãm số
                </Link>
              </DropdownMenuItem>
            </>
          )}

          <DropdownMenuSeparator />

          <DropdownMenuItem asChild>
            <Link href={`/portal/contests/${contestId}/edit`}>
              <Settings /> Chỉnh sửa cấu hình
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/portal/contests/create?duplicateFrom=${contestId}`}>
              <Copy /> Sao chép cấu hình
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/portal/contests/${contestId}/categories`}>
              <Layers /> Hạng mục
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/portal/contests/judging-progress">
              <ClipboardCheck /> Tiến độ chấm thi
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem asChild>
            <Link
              href={`/contests/${contestId}`}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink /> Xem trang công khai
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
