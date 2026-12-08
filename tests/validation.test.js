const { validateProfileInput } = require('../utils/validation');

describe('validateProfileInput', () => {
  test('пропускает корректно заполненный профиль', () => {
    const res = validateProfileInput({ fullName: 'Иванов Иван', skills: ['JS', 'React'] });
    expect(res.isValid).toBe(true);
  });

  test('блокирует пустой массив навыков', () => {
    const res = validateProfileInput({ fullName: 'Иванов Иван', skills: [] });
    expect(res.isValid).toBe(false);
    expect(res.error).toBe('Укажите хотя бы один навык');
  });

  test('пропускает граничную длину ФИО ровно 100 символов', () => {
    const res = validateProfileInput({ fullName: 'А'.repeat(100), skills: ['SQL'] });
    expect(res.isValid).toBe(true);
  });

  test('отклоняет ФИО длиной 101 символ', () => {
    const res = validateProfileInput({ fullName: 'А'.repeat(101), skills: ['SQL'] });
    expect(res.isValid).toBe(false);
  });
});
