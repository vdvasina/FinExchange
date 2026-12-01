const API_URL = '/api';
const getHeaders = () => ({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('token') });
function logout() { localStorage.clear(); window.location.href = '/'; }

async function register() {
  const res = await fetch(API_URL + '/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.value, password: password.value, role: role.value }) });
  const data = await res.json();
  msg.innerText = data.message || data.error;
}

async function login() {
  const res = await fetch(API_URL + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.value, password: password.value }) });
  const data = await res.json();
  if (data.token) {
    localStorage.setItem('token', data.token);
    window.location.href = data.role === 'employer' ? '/employer.html' : '/student.html';
  } else msg.innerText = data.error;
}

async function initStudent() {
  const p = await (await fetch(API_URL + '/profile', { headers: getHeaders() })).json();
  ['full_name', 'education', 'skills', 'projects_link'].forEach(k => document.getElementById(k).value = p[k] || '');
  loadVacancies(); loadStudentApps(); loadNotifications();
}

async function saveProfile() {
  await fetch(API_URL + '/profile', { method: 'PUT', headers: getHeaders(), body: JSON.stringify({ full_name: full_name.value, education: education.value, skills: skills.value, projects_link: projects_link.value }) });
  alert('Резюме сохранено!');
}

async function loadVacancies() {
  const list = await (await fetch(API_URL + '/vacancies?search=' + encodeURIComponent(search.value) + '&format=' + encodeURIComponent(format.value))).json();
  vacancies.innerHTML = list.map(v => '<div class="item"><b>' + v.title + '</b> <span class="badge">' + v.format + '</span> — <b>' + v.payment + '</b><p>' + v.description + '<br><small>Требования: ' + v.requirements + '</small></p><button onclick="applyVacancy(' + v.id + ')">Откликнуться в 1 клик</button></div>').join('') || 'Стажировок пока нет';
}

async function applyVacancy(vacancy_id) {
  const data = await (await fetch(API_URL + '/applications', { method: 'POST', headers: getHeaders(), body: JSON.stringify({ vacancy_id }) })).json();
  alert(data.message || data.error); loadStudentApps();
}

async function loadStudentApps() {
  const list = await (await fetch(API_URL + '/applications/my', { headers: getHeaders() })).json();
  document.getElementById('my-apps').innerHTML = list.map(a => '<div class="item"><b>' + a.title + '</b> — Статус: <span class="badge">' + a.status + '</span></div>').join('') || 'Откликов нет';
}

async function loadNotifications() {
  const list = await (await fetch(API_URL + '/applications/notifications', { headers: getHeaders() })).json();
  if (list.length) notifications.innerHTML = list.map(n => '<div class="item">' + n.message + '</div>').join('');
}

async function initEmployer() { loadEmployerVacancies(); loadEmployerApps(); }

async function createVacancy() {
  await fetch(API_URL + '/vacancies', { method: 'POST', headers: getHeaders(), body: JSON.stringify({ title: v_title.value, description: v_desc.value, requirements: v_req.value, conditions: v_cond.value, format: v_format.value, payment: v_pay.value, contacts: v_contacts.value }) });
  alert('Вакансия опубликована!'); loadEmployerVacancies();
}

async function loadEmployerVacancies() {
  const list = await (await fetch(API_URL + '/vacancies')).json();
  document.getElementById('emp-vacancies').innerHTML = list.map(v => '<div class="item"><b>' + v.title + '</b> (' + v.payment + ') <button style="background:#dc2626;width:auto;" onclick="deleteVacancy(' + v.id + ')">Удалить</button></div>').join('') || 'Вакансий нет';
}

async function deleteVacancy(id) { await fetch(API_URL + '/vacancies/' + id, { method: 'DELETE', headers: getHeaders() }); loadEmployerVacancies(); }

async function loadEmployerApps() {
  const list = await (await fetch(API_URL + '/applications/my', { headers: getHeaders() })).json();
  document.getElementById('emp-apps').innerHTML = list.map(a => '<div class="item"><b>' + a.title + '</b> | Кандидат: ' + (a.full_name || a.student_email) + ' (' + a.skills + ')<br>Статус: <span class="badge">' + a.status + '</span><div class="row"><button onclick="setStatus(' + a.id + ',\'viewed\')">Просмотрено</button><button style="background:#059669;" onclick="setStatus(' + a.id + ',\'invited\')">Пригласить</button><button style="background:#dc2626;" onclick="setStatus(' + a.id + ',\'rejected\')">Отклонить</button></div></div>').join('') || 'Откликов нет';
}

async function setStatus(id, status) {
  const data = await (await fetch(API_URL + '/applications/' + id + '/status', { method: 'PATCH', headers: getHeaders(), body: JSON.stringify({ status }) })).json();
  if (data.error) alert(data.error); loadEmployerApps();
}
