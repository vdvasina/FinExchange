require('dotenv').config();
const express = require('express');
const path = require('path');
const authController = require('./controllers/authController');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.use('/api/profile', require('./routes/profile'));
app.use('/api/vacancies', require('./routes/vacancies'));
app.use('/api/applications', require('./routes/applications'));

if (require.main === module) app.listen(PORT, () => console.log('Сервер запущен на http://localhost:' + PORT));
module.exports = app;
