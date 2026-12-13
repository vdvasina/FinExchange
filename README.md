Запуск FinExchange на Windows

1. Установите Git и Node.js 24 LTS с npm. В VS Code откройте папку репозитория и выберите **Терминал → Новый терминал → PowerShell**.
2. Выполните в корне репозитория:

```powershell
node --version
npm.cmd --version
npm.cmd ci
$env:PORT = '3000'
$env:JWT_SECRET = [guid]::NewGuid().ToString('N')
npm.cmd start
```

3. Откройте http://localhost:3000. В другом терминале проверьте маршруты:

```powershell
(Invoke-WebRequest http://localhost:3000/).StatusCode
(Invoke-WebRequest http://localhost:3000/api/vacancies).StatusCode
```

Ожидается HTTP 200 для обоих маршрутов. Данные записываются в database.sqlite в корне проекта. Для защиты используйте отдельную копию репозитория и демонстрационные учётные записи. Для остановки нажмите Ctrl+C в терминале сервера.

В проверенном коммите /api/health возвращает HTTP 404. Docker-запуск требует отдельной проверки.
