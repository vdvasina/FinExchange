const { validateProfileInput } = require('../utils/validation');

describe('Модульные тесты: Валидация профиля студента', () => {
  test('1. Позитивный: корректные ФИО и навыки проходят', () => {
    const result = validateProfileInput({ fullName: 'Васина Василиса', skills: 'React, JS' });
    expect(result.isValid).toBe(true);
  });

  test('2. Негативный: пустое поле навыков блокируется', () => {
    const result = validateProfileInput({ fullName: 'Васина Василиса', skills: '' });
    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Заполните ключевые навыки');
  });

  test('3. Граничный: ФИО ровно 100 символов проходит', () => {
    const validName = 'А'.repeat(100);
    expect(validateProfileInput({ fullName: validName, skills: 'JS' }).isValid).toBe(true);
  });

  test('4. Граничный: ФИО 101 символ блокируется', () => {
    const longName = 'А'.repeat(101);
    expect(validateProfileInput({ fullName: longName, skills: 'JS' }).isValid).toBe(false);
  });
});
