export const PASSWORD_MIN_LENGTH = 8

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim())
}

type ErrorField = {
  id: string
  error?: string
}

export function focusFirstError(fields: readonly ErrorField[]) {
  const firstInvalid = fields.find((field) => field.error)

  if (firstInvalid) {
    document.getElementById(firstInvalid.id)?.focus()
  }
}
