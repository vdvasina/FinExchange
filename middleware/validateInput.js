function validateVacancyInput(req, res, next) {
  const { title, description, requirements, conditions, format, payment, contacts } = req.body;
  if (!title || !description || !requirements || !conditions || !format || !payment || !contacts) {
    return res.status(400).json({ error: 'Заполните все обязательные поля вакансии' });
  }
  if (title.length > 100 || payment.length > 100) {
    return res.status(400).json({ error: 'Превышена максимальная длина поля (100 символов)' });
  }
  next();
}
module.exports = { validateVacancyInput };
