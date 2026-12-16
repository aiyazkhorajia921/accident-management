export type Validator = (arg: { value: string }) => string | undefined;

export const required: Validator = ({ value }) =>
  value.trim() ? undefined : "Required";

export const timeOptions = Array.from({ length: 96 }, (_, index) => {
  const hours = String(Math.floor(index / 4)).padStart(2, "0");
  const minutes = String((index % 4) * 15).padStart(2, "0");
  return `${hours}:${minutes}`;
});

export const getCurrentApproxTime = () => {
  const date = new Date();
  date.setMinutes(Math.round(date.getMinutes() / 15) * 15, 0, 0);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
};

export const localDateString = () => {
  const date = new Date();
  date.setTime(date.getTime() - date.getTimezoneOffset() * 60_000);
  return date.toISOString().slice(0, 10);
};

export const postcode: Validator = ({ value }) =>
  !value || /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s?\d[A-Za-z]{2}$/.test(value.trim())
    ? undefined
    : "Invalid postcode";

export const notFuture: Validator = ({ value }) => {
  if (!value) return "Required";
  return value > localDateString()
    ? "Date cannot be in the future"
    : undefined;
};

export const optionalDate: Validator = (arg) =>
  arg.value ? notFuture(arg) : undefined;

export const minLen =
  (length: number): Validator =>
  ({ value }) =>
    value.trim().length >= length
      ? undefined
      : `Enter at least ${length} characters`;

export const all =
  (...validators: Validator[]): Validator =>
  (arg) => {
    for (const validator of validators) {
      const error = validator(arg);
      if (error) return error;
    }
    return undefined;
  };