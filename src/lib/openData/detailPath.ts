/** Derive the published detail.json path from a catalog manifest_path. */
export function detailPathFromManifestPath(manifestPath: string): string {
  const path = manifestPath.replace(/^\/+/, "").trim();
  if (!path.endsWith("manifest.json")) {
    throw new Error(`manifest_path must end with manifest.json: ${manifestPath}`);
  }
  return `${path.slice(0, -"manifest.json".length)}detail.json`;
}
