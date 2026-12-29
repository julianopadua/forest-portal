import { parseOpenDataDetail } from "@/lib/openData/detailParse";
import type { OpenDataDetail } from "@/lib/openData/types";

const DB_NAME = "forest-open-data";
const STORE_NAME = "dataset-detail";
const DB_VERSION = 1;

type DetailCacheRecord = {
  dataset_id: string;
  generated_at: string;
  detail: OpenDataDetail;
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("indexedDB unavailable"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "dataset_id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("indexedDB open failed"));
  });
}

export async function readDetailCache(datasetId: string): Promise<OpenDataDetail | null> {
  try {
    const db = await openDb();
    const record = await new Promise<DetailCacheRecord | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const request = tx.objectStore(STORE_NAME).get(datasetId);
      request.onsuccess = () => resolve(request.result as DetailCacheRecord | undefined);
      request.onerror = () => reject(request.error ?? new Error("indexedDB read failed"));
    });
    db.close();
    if (!record) return null;
    return parseOpenDataDetail(record.detail);
  } catch {
    return null;
  }
}

export async function writeDetailCache(detail: OpenDataDetail): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put({
        dataset_id: detail.dataset_id,
        generated_at: detail.generated_at,
        detail,
      } satisfies DetailCacheRecord);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("indexedDB write failed"));
    });
    db.close();
  } catch {
    // Cache is optional; a failed write must not block the view.
  }
}
