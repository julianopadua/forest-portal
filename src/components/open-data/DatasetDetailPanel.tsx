"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { localeToBcp47 } from "@/i18n/localeTag";
import { readDetailCache, writeDetailCache } from "@/lib/openData/detailCache";
import { parseOpenDataDetail } from "@/lib/openData/detailParse";
import type {
  OpenDataDetail,
  OpenDataDetailFile,
  OpenDataDetailShape,
  OpenDataDetailTable,
} from "@/lib/openData/types";

type PanelState = "closed" | "loading" | "ready" | "unavailable";

function isMissingStatus(status: number) {
  return status === 400 || status === 404;
}

function formatCount(value: number | null | undefined, bcp47: string) {
  if (value == null || !Number.isFinite(value)) return null;
  return value.toLocaleString(bcp47);
}

function shapeSummary(
  shape: OpenDataDetailShape | null | undefined,
  labels: {
    shapeTable: string;
    shapeArchive: string;
    shapeWorkbook: string;
    shapeGeospatial: string;
    shapeDocument: string;
    shapeOther: string;
    rows: string;
    columns: string;
    members: string;
    sheets: string;
  },
  bcp47: string,
) {
  if (!shape) return null;
  const kindLabel =
    shape.kind === "table"
      ? labels.shapeTable
      : shape.kind === "archive"
        ? labels.shapeArchive
        : shape.kind === "workbook"
          ? labels.shapeWorkbook
          : shape.kind === "geospatial"
            ? labels.shapeGeospatial
            : shape.kind === "document"
              ? labels.shapeDocument
              : labels.shapeOther;

  const bits = [kindLabel];
  const rows = formatCount(shape.row_count, bcp47);
  const columns = formatCount(shape.column_count, bcp47);
  const members = formatCount(shape.member_count, bcp47);
  const sheets = formatCount(shape.sheet_count, bcp47);
  if (rows) bits.push(`${rows} ${labels.rows}`);
  if (columns) bits.push(`${columns} ${labels.columns}`);
  if (members) bits.push(`${members} ${labels.members}`);
  if (sheets) bits.push(`${sheets} ${labels.sheets}`);
  return bits.join(" · ");
}

function TableBlock({
  table,
  labels,
  bcp47,
  defaultOpen,
}: {
  table: OpenDataDetailTable;
  labels: {
    columns: string;
    rows: string;
    columnName: string;
    columnType: string;
    columnMeaning: string;
    meaningOfficial: string;
    meaningInferred: string;
    meaningUnknown: string;
    noMeaning: string;
  };
  bcp47: string;
  defaultOpen: boolean;
}) {
  const columnCount = table.column_count ?? table.columns.length;
  const rowCount = formatCount(table.row_count, bcp47);
  const summaryBits = [
    table.name || labels.columns,
    rowCount ? `${rowCount} ${labels.rows}` : null,
    `${columnCount.toLocaleString(bcp47)} ${labels.columns}`,
  ].filter(Boolean);

  return (
    <details className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)]" open={defaultOpen}>
      <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium text-[color:var(--text)] marker:content-none [&::-webkit-details-marker]:hidden">
        {summaryBits.join(" · ")}
      </summary>
      {table.columns.length > 0 ? (
        <div className="overflow-x-auto border-t border-[color:var(--border)]">
          <table className="min-w-full text-left text-xs">
            <thead className="text-[10px] uppercase tracking-wider text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-2 font-bold">{labels.columnName}</th>
                <th className="px-4 py-2 font-bold">{labels.columnType}</th>
                <th className="px-4 py-2 font-bold">{labels.columnMeaning}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--border)]">
              {table.columns.map((column) => {
                const sourceLabel =
                  column.meaning_source === "official_dictionary"
                    ? labels.meaningOfficial
                    : column.meaning_source === "inferred"
                      ? labels.meaningInferred
                      : labels.meaningUnknown;
                return (
                  <tr key={column.name}>
                    <td className="px-4 py-2 font-mono text-[color:var(--text)]">{column.name}</td>
                    <td className="px-4 py-2 text-[color:var(--muted)]">{column.inferred_type || "—"}</td>
                    <td className="px-4 py-2 text-[color:var(--text)]">
                      <div>{column.meaning?.trim() ? column.meaning : labels.noMeaning}</div>
                      <div className="mt-0.5 text-[10px] uppercase tracking-wider text-[color:var(--muted)]">
                        {sourceLabel}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </details>
  );
}

function FileBlock({
  file,
  labels,
  bcp47,
  defaultOpen,
}: {
  file: OpenDataDetailFile;
  labels: Parameters<typeof TableBlock>[0]["labels"] & {
    fileType: string;
    shapeTable: string;
    shapeArchive: string;
    shapeWorkbook: string;
    shapeGeospatial: string;
    shapeDocument: string;
    shapeOther: string;
    members: string;
    sheets: string;
  };
  bcp47: string;
  defaultOpen: boolean;
}) {
  const shapeText = shapeSummary(file.shape, labels, bcp47);
  const tables = file.tables ?? [];

  return (
    <details
      className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]"
      open={defaultOpen}
    >
      <summary className="cursor-pointer list-none px-4 py-3 marker:content-none [&::-webkit-details-marker]:hidden">
        <div className="text-sm font-medium text-[color:var(--text)]">{file.filename}</div>
        <div className="mt-1 text-[11px] text-[color:var(--muted)]">
          {[file.period, file.file_type ? `${labels.fileType}: ${file.file_type}` : null, shapeText]
            .filter(Boolean)
            .join(" · ")}
        </div>
      </summary>
      {tables.length > 0 ? (
        <div className="space-y-2 border-t border-[color:var(--border)] px-3 py-3">
          {tables.map((table) => (
            <TableBlock
              key={`${file.filename}:${table.name}`}
              table={table}
              labels={labels}
              bcp47={bcp47}
              defaultOpen={tables.length === 1}
            />
          ))}
        </div>
      ) : null}
    </details>
  );
}

export function DatasetDetailPanel({
  datasetId,
  detailUrl,
}: {
  datasetId: string;
  detailUrl: string;
}) {
  const { dict, locale } = useI18n();
  const labels = dict.openData.dataset.detail;
  const bcp47 = localeToBcp47(locale);
  const [state, setState] = useState<PanelState>("closed");
  const [detail, setDetail] = useState<OpenDataDetail | null>(null);

  async function openDetail() {
    if (state !== "closed") {
      setState("closed");
      return;
    }

    setState("loading");

    const cached = await readDetailCache(datasetId);
    if (cached) {
      setDetail(cached);
      setState("ready");
    }

    try {
      const response = await fetch(detailUrl, { cache: "no-store" });
      if (isMissingStatus(response.status) || !response.ok) {
        if (!cached) setState("unavailable");
        return;
      }
      const parsed = parseOpenDataDetail(await response.json());
      if (!parsed) {
        if (!cached) setState("unavailable");
        return;
      }
      await writeDetailCache(parsed);
      setDetail(parsed);
      setState("ready");
    } catch {
      if (!cached) setState("unavailable");
    }
  }

  const files = detail?.files ?? [];
  const showPanel = state !== "closed";

  return (
    <section className="mt-6">
      <button
        type="button"
        onClick={openDetail}
        aria-expanded={showPanel}
        data-testid="dataset-detail-toggle"
        className="text-sm font-medium text-[color:var(--muted)] underline-offset-4 hover:text-[color:var(--foreground)] hover:underline"
      >
        {showPanel && state !== "loading" ? labels.hide : labels.open}
      </button>

      {showPanel ? (
        <div
          data-testid="dataset-detail-panel"
          className="mt-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-4"
        >
          {state === "loading" && !detail ? (
            <p className="text-sm text-[color:var(--muted)]">{labels.loading}</p>
          ) : null}

          {state === "unavailable" ? (
            <p className="text-sm text-[color:var(--muted)]">{labels.unavailable}</p>
          ) : null}

          {detail && state !== "unavailable" ? (
            <div className="space-y-3">
              {detail.generation_status === "failed" ? (
                <p className="text-sm text-[color:var(--muted)]">{labels.generationFailed}</p>
              ) : null}

              {detail.warnings.length > 0 ? (
                <ul className="space-y-1 text-xs text-[color:var(--muted)]">
                  {detail.warnings.map((warning) => (
                    <li key={warning}>{warning}</li>
                  ))}
                </ul>
              ) : null}

              {files.length === 0 && detail.generation_status !== "failed" ? (
                <p className="text-sm text-[color:var(--muted)]">{labels.noFiles}</p>
              ) : null}

              {files.map((file) => (
                <FileBlock
                  key={`${file.source_url}:${file.filename}`}
                  file={file}
                  labels={labels}
                  bcp47={bcp47}
                  defaultOpen={files.length === 1}
                />
              ))}

              {detail.undownloadable_files.length > 0 ? (
                <div className="pt-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--muted)]">
                    {labels.undownloadable}
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-[color:var(--muted)]">
                    {detail.undownloadable_files.map((file) => (
                      <li key={file.source_url}>
                        {file.filename || file.source_url}
                        {file.reason ? ` · ${file.reason}` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
