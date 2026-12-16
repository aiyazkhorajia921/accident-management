import { useState } from "react";
import { Link } from "react-router-dom";
import type { AccidentData } from "../store";
import { getCurrentApproxTime } from "../shared/helpers";
import type { AccidentPhoto } from "../shared/photoStorage";
import AccidentDetailsSection from "./accident-form/AccidentDetailsSection";
import PersonSections from "./accident-form/PersonSections";
import ReviewSections from "./accident-form/ReviewSections";
import SupportingPhotosSection from "./accident-form/SupportingPhotosSection";
import { useAccidentForm } from "./accident-form/formTypes";

const empty: AccidentData = {
  date: "",
  time: "",
  firstName: "",
  surname: "",
  contactNumber: "",
  accidentPersonRole: "",
  visitPurpose: "",
  location: "",
  injury: "",
  treatmentType: "",
  description: "",
  actionTaken: "",
  reportedBy: "",
  address: "",
  postcode: "",
  fillerFirstName: "",
  fillerSurname: "",
  fillerContactNumber: "",
  fillerAddress: "",
  fillerPostcode: "",
  signature: "",
  signDate: "",
  consent: false,
  personSignature: "",
  personDate: "",
  employerSignature: "",
  employerDate: "",
};

interface AccidentFormProps {
  initialValues?: Partial<AccidentData>;
  initialPhotos?: AccidentPhoto[];
  onSubmit: (
    value: AccidentData,
    photos: AccidentPhoto[],
  ) => void | Promise<void>;
  submitLabel: string;
}

export default function AccidentForm({
  initialValues,
  initialPhotos = [],
  onSubmit,
  submitLabel,
}: AccidentFormProps) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [submitError, setSubmitError] = useState("");
  const form = useAccidentForm({
    defaultValues: {
      ...empty,
      ...initialValues,
      time: initialValues?.time ?? getCurrentApproxTime(),
      privacyAccepted: false,
    },
    onSubmit: async (value) => {
      const { privacyAccepted, ...data } = value;
      setSubmitError("");
      try {
        await onSubmit(data, photos);
      } catch (error) {
        setSubmitError(
          error instanceof Error ? error.message : "Unable to save the accident.",
        );
      }
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <PersonSections form={form} />
      <AccidentDetailsSection form={form} />
      <SupportingPhotosSection photos={photos} setPhotos={setPhotos} />
      <ReviewSections form={form} />

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="rounded-lg bg-brand px-6 py-3 font-bold text-white shadow-sm transition hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          {submitLabel}
        </button>
        <Link
          to="/"
          className="rounded-lg border border-field-border px-6 py-3 font-semibold text-heading-text transition hover:bg-field-hover"
        >
          Cancel
        </Link>
      </div>
      {submitError && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {submitError}
        </p>
      )}
    </form>
  );
}
