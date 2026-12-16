import { useForm } from "@tanstack/react-form";
import type { AccidentData } from "../../store";

export interface AccidentFormValues extends AccidentData {
  privacyAccepted: boolean;
}

interface UseAccidentFormOptions {
  defaultValues: AccidentFormValues;
  onSubmit: (value: AccidentFormValues) => void | Promise<void>;
}

export function useAccidentForm({
  defaultValues,
  onSubmit,
}: UseAccidentFormOptions) {
  return useForm({
    defaultValues,
    onSubmit: async ({ value }) => onSubmit(value),
  });
}

export type AccidentFormApi = ReturnType<typeof useAccidentForm>;
export type StringFieldName = {
  [Name in keyof AccidentFormValues]: AccidentFormValues[Name] extends string
    ? Name
    : never;
}[keyof AccidentFormValues];
