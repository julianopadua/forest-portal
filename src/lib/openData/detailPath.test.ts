import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { parseOpenDataDetail } from "./detailParse";
import { detailPathFromManifestPath } from "./detailPath";

const fixturePath = join(dirname(fileURLToPath(import.meta.url)), "fixtures/detail.schema-1.0.json");

describe("detailPathFromManifestPath", () => {
  it("replaces trailing manifest.json with detail.json", () => {
    assert.equal(
      detailPathFromManifestPath("inpe/bdqueimadas/focos_br_ref/manifest.json"),
      "inpe/bdqueimadas/focos_br_ref/detail.json",
    );
  });

  it("strips a leading slash before deriving the path", () => {
    assert.equal(
      detailPathFromManifestPath("/cvm/processo_sancionador/manifest.json"),
      "cvm/processo_sancionador/detail.json",
    );
  });
});

describe("parseOpenDataDetail", () => {
  it("accepts the schema 1.0 fixture", () => {
    const raw = JSON.parse(readFileSync(fixturePath, "utf8"));
    const parsed = parseOpenDataDetail(raw);
    assert.ok(parsed);
    assert.equal(parsed.dataset_id, "inpe_bdqueimadas_focos");
    assert.equal(parsed.files[0]?.file_type, "zip");
    assert.equal(parsed.files[0]?.tables?.[0]?.columns[0]?.name, "lat");
  });
});
