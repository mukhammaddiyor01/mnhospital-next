// The server validates the final value. This mirrors its format for immediate feedback.
export function preparePhone(value: string): string | null {
  const phone = value.replace(/[\s()-]/g, '');
  return /^(?:\+?[1-9]\d{7,14}|0\d{1,2}\d{3,4}\d{4})$/.test(phone) ? phone : null;
}
