export interface AccidentPhoto {
  id: string;
  name: string;
  type: string;
  size: number;
  blob: Blob;
}

interface AccidentPhotoRecord {
  accidentId: string;
  photos: AccidentPhoto[];
}

export const MAX_ACCIDENT_PHOTOS = 10;
export const MAX_PHOTO_SIZE_BYTES = 2 * 1024 * 1024;
export const PHOTO_ACCEPT = ".jpg,.jpeg,.png,.gif";

const DATABASE_NAME = "accident-reporting";
const DATABASE_VERSION = 1;
const PHOTO_STORE = "accident-photos";

function openPhotoDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      request.result.createObjectStore(PHOTO_STORE, { keyPath: "accidentId" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Unable to open local photo storage."));
    request.onblocked = () =>
      reject(new Error("Local photo storage is blocked by another browser tab."));
  });
}

export function isSupportedPhoto(file: File): boolean {
  return /\.(jpe?g|png|gif)$/i.test(file.name);
}

export function createAccidentPhoto(file: File): AccidentPhoto {
  return {
    id: crypto.randomUUID(),
    name: file.name,
    type: file.type,
    size: file.size,
    blob: file,
  };
}

export async function getAccidentPhotos(
  accidentId: string,
): Promise<AccidentPhoto[]> {
  const database = await openPhotoDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(PHOTO_STORE, "readonly");
      const request = transaction
        .objectStore(PHOTO_STORE)
        .get(accidentId) as IDBRequest<AccidentPhotoRecord | undefined>;

      request.onsuccess = () => resolve(request.result?.photos ?? []);
      request.onerror = () =>
        reject(request.error ?? new Error("Unable to load accident photos."));
    });
  } finally {
    database.close();
  }
}

export async function saveAccidentPhotos(
  accidentId: string,
  photos: AccidentPhoto[],
): Promise<void> {
  const database = await openPhotoDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(PHOTO_STORE, "readwrite");
      const photoStore = transaction.objectStore(PHOTO_STORE);

      if (photos.length === 0) {
        photoStore.delete(accidentId);
      } else {
        photoStore.put({ accidentId, photos } satisfies AccidentPhotoRecord);
      }

      transaction.oncomplete = () => resolve();
      transaction.onerror = () =>
        reject(transaction.error ?? new Error("Unable to save accident photos."));
      transaction.onabort = () =>
        reject(transaction.error ?? new Error("Saving accident photos was aborted."));
    });
  } finally {
    database.close();
  }
}

export async function deleteAccidentPhotos(accidentId: string): Promise<void> {
  const database = await openPhotoDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(PHOTO_STORE, "readwrite");
      transaction.objectStore(PHOTO_STORE).delete(accidentId);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () =>
        reject(transaction.error ?? new Error("Unable to delete accident photos."));
      transaction.onabort = () =>
        reject(transaction.error ?? new Error("Deleting accident photos was aborted."));
    });
  } finally {
    database.close();
  }
}

// TODO: Replace browser-local IndexedDB with backend photo uploads when the API is ready.
