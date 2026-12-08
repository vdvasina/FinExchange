function validateProfileInput({ fullName, skills }) {
  if (!fullName || typeof fullName !== 'string' || fullName.trim().length === 0) {
    return { isValid: false, error: 'ФИО обязательно для заполнения' };
  }
  if (fullName.trim().length > 100) {
    return { isValid: false, error: 'ФИО не должно превышать 100 символов' };
  }
  if (!Array.isArray(skills) || skills.length === 0) {
    return { isValid: false, error: 'Укажите хотя бы один навык' };
  }
  return { isValid: true, errors: [] };
}

module.exports = { validateProfileInput };
