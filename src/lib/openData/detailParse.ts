import type {
  OpenDataDetail,
  OpenDataDetailColumn,
  OpenDataDetailDownloadStatus,
  OpenDataDetailFile,
  OpenDataDetailGenerationStatus,
  OpenDataDetailMeaningConfidence,
  OpenDataDetailMeaningSource,
  OpenDataDetailShape,
  OpenDataDetailShapeKind,
  OpenDataDetailTable,
  OpenDataDetailUndownloadableFile,
} from "@/lib/openData/types";

const GENERATION_STATUSES = new Set<OpenDataDetailGenerationStatus>([
  "success",
  "success_partial_fallback",
  "failed",
]);

const DOWNLOAD_STATUSES = new Set<OpenDataDetailDownloadStatus>([
  "ok",
  "failed",
  "skipped",
  "unreachable_from_vm",
]);

const MEANING_SOURCES = new Set<OpenDataDetailMeaningSource>([
  "official_dictionary",
  "inferred",
  "unknown",
]);

const MEANING_CONFIDENCE = new Set<OpenDataDetailMeaningConfidence>([
  "high",
  "medium",
  "low",
]);

const SHAPE_KINDS = new Set<OpenDataDetailShapeKind>([
  "table",
  "archive",
  "workbook",
  "geospatial",
  "document",
  "other",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function asNumber(value: unknown): number | null | undefined {
  if (value == null) return value === null ? null : undefined;
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function parseColumn(value: unknown): OpenDataDetailColumn | null {
  if (!isRecord(value)) return null;
  const name = asString(value.name);
  if (!name) return null;
  const meaningSource = asString(value.meaning_source);
  const meaningConfidence = asString(value.meaning_confidence);
  return {
    name,
    inferred_type: asString(value.inferred_type) ?? null,
    meaning: value.meaning == null ? null : asString(value.meaning) ?? null,
    meaning_source:
      meaningSource && MEANING_SOURCES.has(meaningSource as OpenDataDetailMeaningSource)
        ? (meaningSource as OpenDataDetailMeaningSource)
        : null,
    meaning_confidence:
      meaningConfidence &&
      MEANING_CONFIDENCE.has(meaningConfidence as OpenDataDetailMeaningConfidence)
        ? (meaningConfidence as OpenDataDetailMeaningConfidence)
        : null,
    dictionary_url: asString(value.dictionary_url) ?? null,
  };
}

function parseTable(value: unknown): OpenDataDetailTable | null {
  if (!isRecord(value)) return null;
  const name = asString(value.name) ?? "";
  const columns = Array.isArray(value.columns)
    ? value.columns.map(parseColumn).filter((col): col is OpenDataDetailColumn => col !== null)
    : [];
  return {
    name,
    row_count: asNumber(value.row_count) ?? null,
    column_count: asNumber(value.column_count) ?? columns.length,
    columns,
  };
}

function parseShape(value: unknown): OpenDataDetailShape | null {
  if (!isRecord(value)) return null;
  const kind = asString(value.kind);
  if (!kind || !SHAPE_KINDS.has(kind as OpenDataDetailShapeKind)) return null;
  return {
    kind: kind as OpenDataDetailShapeKind,
    row_count: asNumber(value.row_count) ?? null,
    column_count: asNumber(value.column_count) ?? null,
    member_count: asNumber(value.member_count) ?? null,
    sheet_count: asNumber(value.sheet_count) ?? null,
  };
}

function parseFile(value: unknown): OpenDataDetailFile | null {
  if (!isRecord(value)) return null;
  const filename = asString(value.filename);
  const sourceUrl = asString(value.source_url);
  if (!filename || !sourceUrl) return null;
  const downloadStatus = asString(value.download_status);
  const tables = Array.isArray(value.tables)
    ? value.tables.map(parseTable).filter((table): table is OpenDataDetailTable => table !== null)
    : [];
  return {
    filename,
    source_url: sourceUrl,
    period: asString(value.period) ?? null,
    file_type: asString(value.file_type) ?? null,
    content_type: asString(value.content_type) ?? null,
    size_bytes: asNumber(value.size_bytes) ?? null,
    download_status:
      downloadStatus && DOWNLOAD_STATUSES.has(downloadStatus as OpenDataDetailDownloadStatus)
        ? (downloadStatus as OpenDataDetailDownloadStatus)
        : "ok",
    shape: parseShape(value.shape),
    tables,
  };
}

function parseUndownloadable(value: unknown): OpenDataDetailUndownloadableFile | null {
  if (!isRecord(value)) return null;
  const sourceUrl = asString(value.source_url);
  if (!sourceUrl) return null;
  return {
    source_url: sourceUrl,
    filename: asString(value.filename) ?? null,
    reason: asString(value.reason) ?? null,
    vm_tls_failure: value.vm_tls_failure === true,
  };
}

export function parseOpenDataDetail(raw: unknown): OpenDataDetail | null {
  if (!isRecord(raw)) return null;
  const datasetId = asString(raw.dataset_id);
  const generatedAt = asString(raw.generated_at);
  const generationStatus = asString(raw.generation_status);
  if (!datasetId || !generatedAt || !generationStatus) return null;
  if (!GENERATION_STATUSES.has(generationStatus as OpenDataDetailGenerationStatus)) {
    return null;
  }

  const files = Array.isArray(raw.files)
    ? raw.files.map(parseFile).filter((file): file is OpenDataDetailFile => file !== null)
    : [];
  const undownloadable = Array.isArray(raw.undownloadable_files)
    ? raw.undownloadable_files
        .map(parseUndownloadable)
        .filter((file): file is OpenDataDetailUndownloadableFile => file !== null)
    : [];
  const warnings = Array.isArray(raw.warnings)
    ? raw.warnings.filter((item): item is string => typeof item === "string")
    : [];

  const dictionary = isRecord(raw.dictionary)
    ? {
        source_url: asString(raw.dictionary.source_url) ?? null,
        filename: asString(raw.dictionary.filename) ?? null,
        status: asString(raw.dictionary.status) ?? null,
      }
    : null;

  return {
    schema_version: asString(raw.schema_version) ?? "1.0",
    dataset_id: datasetId,
    generated_at: generatedAt,
    generation_status: generationStatus as OpenDataDetailGenerationStatus,
    warnings,
    dictionary,
    files,
    undownloadable_files: undownloadable,
  };
}
