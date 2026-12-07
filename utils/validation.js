function validateProfileInput(data) {
  if (!data.skills || data.skills.trim() === '') {
    return { isValid: false, error: 'Заполните ключевые навыки' };
  }
  if (data.fullName && data.fullName.length > 100) {
    return { isValid: false, error: 'Слишком длинное ФИО' };
  }
  return { isValid: true };
}

module.exports = { validateProfileInput };
