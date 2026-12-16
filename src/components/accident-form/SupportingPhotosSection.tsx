import { useState, type Dispatch, type SetStateAction } from "react";
import {
  createAccidentPhoto,
  isSupportedPhoto,
  MAX_ACCIDENT_PHOTOS,
  MAX_PHOTO_SIZE_BYTES,
  PHOTO_ACCEPT,
  type AccidentPhoto,
} from "../../shared/photoStorage";
import { lineCls, Section } from "./FormElements";

export default function SupportingPhotosSection({
  photos,
  setPhotos,
}: {
  photos: AccidentPhoto[];
  setPhotos: Dispatch<SetStateAction<AccidentPhoto[]>>;
}) {
  const [photoError, setPhotoError] = useState("");

  return (
    <Section n={4} title="Supporting Photographs (Optional)">
      <p className="text-sm text-muted-text">
        Where safe and appropriate to do so, please upload any photographs
        showing the injury sustained and/or the location where the accident
        occurred. Photographs should only be provided where relevant to the
        accident and must not place anyone at further risk.
      </p>
      <p className="text-xs text-muted-text">
        Upload up to {MAX_ACCIDENT_PHOTOS} photos, with a maximum size of 2 MB
        each. Accepted formats: JPG, PNG, GIF.
      </p>
      <input
        type="file"
        accept={PHOTO_ACCEPT}
        multiple
        disabled={photos.length >= MAX_ACCIDENT_PHOTOS}
        className={lineCls}
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          if (files.length === 0) return;

          const availableSlots = MAX_ACCIDENT_PHOTOS - photos.length;
          const unsupportedFiles = files.filter(
            (file) => !isSupportedPhoto(file),
          );
          const oversizedFiles = files.filter(
            (file) => file.size > MAX_PHOTO_SIZE_BYTES,
          );
          const validFiles = files.filter(
            (file) =>
              isSupportedPhoto(file) && file.size <= MAX_PHOTO_SIZE_BYTES,
          );
          const errors: string[] = [];

          if (unsupportedFiles.length > 0) {
            errors.push("Only common photo formats are accepted.");
          }
          if (oversizedFiles.length > 0) {
            errors.push("Each photo must be 2 MB or smaller.");
          }
          if (validFiles.length > availableSlots) {
            errors.push(
              `You can attach up to ${availableSlots} more photo${availableSlots === 1 ? "" : "s"}.`,
            );
            setPhotoError(errors.join(" "));
            return;
          }

          setPhotos((current) => [
            ...current,
            ...validFiles.map(createAccidentPhoto),
          ]);
          setPhotoError(errors.join(" "));
        }}
      />
      <p className="text-xs text-muted-text">
        {photos.length} of {MAX_ACCIDENT_PHOTOS} photos selected.
      </p>
      {photoError && (
        <p role="alert" className="text-xs text-red-700">
          {photoError}
        </p>
      )}
      {photos.length > 0 && (
        <ul className="space-y-2">
          {photos.map((photo) => (
            <li
              key={photo.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-divider px-3 py-2 text-sm"
            >
              <span className="min-w-0 truncate text-heading-text">
                {photo.name}{" "}
                <span className="text-muted-text">
                  ({(photo.size / 1024 / 1024).toFixed(2)} MB)
                </span>
              </span>
              <button
                type="button"
                className="shrink-0 font-semibold text-red-700 hover:underline"
                onClick={() => {
                  setPhotos((current) =>
                    current.filter((item) => item.id !== photo.id),
                  );
                  setPhotoError("");
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
