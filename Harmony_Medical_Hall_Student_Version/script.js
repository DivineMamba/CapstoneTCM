// script.js - Main Application Logic
/* ===== Settings ===== */
const DAILY_LIMIT = 10;      // maximum patients accepted per day
const MAX_DAYS_AHEAD = 60;   // how far in advance patients may book
const SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30',
               '14:00','14:30','15:00','15:30','16:00','16:30'];

/* ===== Helpers ===== */
const $ = (s) => document.querySelector(s);
const pad = (n) => String(n).padStart(2, '0');
const dateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => dateStr(new Date());
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dateStr(d); };
const nowTime = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const showMsg = (id, text, ok) => { const el = $('#' + id); el.textContent = text; el.className = 'msg ' + (ok ? 'ok' : 'error'); };

/* ===== State ===== */
let users = load('hm_users', []);
let appts = load('hm_appts', []);
let sessionId = load('hm_session', null);
let editingId = null;

const bookingForm = $('#bookingForm');
const profileForm = $('#profileForm');

function me() { return users.find(u => u.id === sessionId) || null; }
function dayCount(date, exceptId) { return appts.filter(a => a.date === date && a.id !== exceptId).length; }
function slotFree(date, time, exceptId) { return !appts.some(a => a.date === date && a.time === time && a.id !== exceptId); }
function slotPassed(date, time) { return date === todayStr() && time <= nowTime(); }

function validateBooking(date, time, exceptId) {
  if (!date) return 'Please choose a date.';
  if (date < todayStr()) return 'The date cannot be in the past.';
  if (date > addDays(MAX_DAYS_AHEAD)) return `You can book up to ${MAX_DAYS_AHEAD} days ahead.`;
  if (new Date(date + 'T00:00').getDay() === 0) return 'The hall is closed on Sundays.';
  if (!time) return 'Please choose a time.';
  if (slotPassed(date, time)) return 'That time has already passed today.';
  if (dayCount(date, exceptId) >= DAILY_LIMIT) return 'Sorry, this day is fully booked. Please choose another date.';
  if (appts.some(a => a.userId === sessionId && a.date === date && a.id !== exceptId)) return 'You already have an appointment on this date.';
  if (!slotFree(date, time, exceptId)) return 'That time slot has just been taken. Please pick another.';
  return null;
}

function fillTimes() {
  const date = bookingForm.date.value;
  const prev = bookingForm.time.value;
  bookingForm.time.innerHTML = '<option value="">Select a time</option>' + SLOTS.map(t => {
    const off = date && (!slotFree(date, t, editingId) || slotPassed(date, t));
    return `<option value="${t}" ${off ? 'disabled' : ''}>${t}${off ? ' (unavailable)' : ''}</option>`;
  }).join('');
  if (prev) bookingForm.time.value = prev;
}

function updateHint() {
  const date = bookingForm.date.value;
  const hint = $('#dayHint');
  if (!date) {
    hint.textContent = `Up to ${DAILY_LIMIT} patients are accepted per day.`;
    hint.className = 'hint';
    return;
  }
  const left = DAILY_LIMIT - dayCount(date, editingId);
  hint.textContent = left > 0 ? `${left} of ${DAILY_LIMIT} places left on this day.` : 'Fully booked. Please choose another date.';
  hint.className = 'hint' + (left > 0 ? '' : ' error');
}

function renderAppts() {
  const mine = appts
    .filter(a => a.userId === sessionId)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $('#apptList').innerHTML = mine.length ? mine.map(a => `
    <div class="appt">
      <div><strong>${a.date} · ${a.time}</strong><p>${esc(a.reason)}</p></div>
      <div class="appt-actions">
        <button class="btn ghost small" data-edit="${a.id}" style="color:var(--red);border-color:var(--gold-dark)">Update</button>
        <button class="btn danger small" data-del="${a.id}">Delete</button>
      </div>
    </div>`).join('') : '<p class="muted">You have no appointments yet.</p>';
}

function resetBooking() {
  editingId = null;
  bookingForm.reset();
  bookingForm.date.min = todayStr();
  bookingForm.date.max = addDays(MAX_DAYS_AHEAD);
  $('#bookingTitle').textContent = 'Book an Appointment';
  $('#bookBtn').textContent = 'Book';
  $('#cancelEditBtn').classList.add('hidden');
  fillTimes();
  updateHint();
}

function startEdit(id) {
  const a = appts.find(x => x.id === id && x.userId === sessionId);
  if (!a) return;
  editingId = id;
  bookingForm.date.value = a.date;
  fillTimes();
  bookingForm.time.value = a.time;
  bookingForm.reason.value = a.reason;
  $('#bookingTitle').textContent = 'Update Appointment';
  $('#bookBtn').textContent = 'Save Changes';
  $('#cancelEditBtn').classList.remove('hidden');
  updateHint();
  bookingForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderAll() {
  const u = me();
  $('#guestNav').classList.toggle('hidden', !!u);
  $('#userNav').classList.toggle('hidden', !u);
  $('#guestBox').classList.toggle('hidden', !!u);
  $('#memberBox').classList.toggle('hidden', !u);
  if (u) {
    $('#welcomeText').textContent = `Welcome, ${u.name}`;
    profileForm.name.value = u.name;
    profileForm.email.value = u.email;
    profileForm.phone.value = u.phone;
    profileForm.dob.value = u.dob;
    renderAppts();
  }
  updateHint();
}

/* ===== Booking events ===== */
bookingForm.date.addEventListener('change', () => {
  bookingForm.time.value = '';
  fillTimes();
  updateHint();
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = bookingForm.date.value;
  const t = bookingForm.time.value;
  const r = bookingForm.reason.value.trim();
  const err = validateBooking(d, t, editingId);
  if (err) return showMsg('bookingMsg', err, false);

  const wasEdit = !!editingId;
  if (wasEdit) {
    const a = appts.find(x => x.id === editingId && x.userId === sessionId);
    Object.assign(a, { date: d, time: t, reason: r, updatedAt: Date.now() });
  } else {
    appts.push({ id: uid(), userId: sessionId, date: d, time: t, reason: r, createdAt: Date.now() });
  }
  save('hm_appts', appts);
  resetBooking();
  renderAppts();
  showMsg('bookingMsg', wasEdit ? 'Appointment updated.' : 'Appointment booked. See you soon!', true);
});

$('#cancelEditBtn').addEventListener('click', () => { resetBooking(); showMsg('bookingMsg', '', true); });

$('#apptList').addEventListener('click', (e) => {
  const edit = e.target.closest('[data-edit]');
  const del = e.target.closest('[data-del]');
  if (edit) startEdit(edit.dataset.edit);
  if (del) {
    if (!confirm('Cancel and delete this appointment?')) return;
    const id = del.dataset.del;
    appts = appts.filter(a => !(a.id === id && a.userId === sessionId));
    save('hm_appts', appts);
    if (editingId === id) resetBooking();
    renderAppts();
    updateHint();
    showMsg('bookingMsg', 'Appointment deleted.', true);
  }
});

/* ===== Profile ===== */
profileForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = me();
  const f = profileForm;
  const email = f.email.value.trim().toLowerCase();
  if (users.some(x => x.email === email && x.id !== u.id)) return showMsg('profileMsg', 'That email is already registered.', false);
  if (f.password.value && f.password.value.length < 6) return showMsg('profileMsg', 'Password must be at least 6 characters.', false);
  Object.assign(u, { name: f.name.value.trim(), email, phone: f.phone.value.trim(), dob: f.dob.value });
  if (f.password.value) u.password = f.password.value;
  save('hm_users', users);
  f.password.value = '';
  renderAll();
  showMsg('profileMsg', 'Details saved.', true);
});

/* ===== Logout ===== */
$('#logoutBtn').addEventListener('click', () => {
  sessionId = null;
  save('hm_session', null);
  resetBooking();
  renderAll();
});

/* ===== Init ===== */
resetBooking();
renderAll();
