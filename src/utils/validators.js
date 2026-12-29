export function isValidPhone(phone) {
  const digits = (phone || '').replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13
}

export function isValidEmail(email) {
  if (!email) return true // optional in some forms
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
