// register.js

// Elements
const form = document.getElementById('registerForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const department = document.getElementById('department');
const year = document.getElementById('year');
const togglePassword = document.getElementById('togglePassword');
const successToastEl = document.getElementById('successToast');

// Bootstrap toast instance
const toast = new bootstrap.Toast(successToastEl, { delay: 2500 });

// --- Show / Hide password ---
togglePassword.addEventListener('click', () => {
  const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
  password.setAttribute('type', type);
  // toggle icon class
  togglePassword.classList.toggle('fa-eye-slash');
});

// --- Helpers ---
function isValidUniversityEmail(emailValue) {
  
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(emailValue) && emailValue.toLowerCase().endsWith('@nmu.edu.eg');
}

function isValidPassword(pw) {
  // at least 8 chars and contains a number
  return pw.length >= 8 && /\d/.test(pw);
}

function markInvalid(elem, messageElem=null) {
  elem.classList.add('is-invalid');
  if (messageElem) messageElem.style.display = 'block';
}
function clearInvalid(elem, messageElem=null) {
  elem.classList.remove('is-invalid');
  if (messageElem) messageElem.style.display = 'none';
}

// --- On submit ---
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // clear previous invalids
  [fullName, email, password, department, year].forEach(el => clearInvalid(el));
  document.getElementById('emailFeedback').style.display = 'none';
  document.getElementById('passwordFeedback').style.display = 'none';

  let ok = true;

  // name
  if (fullName.value.trim() === '') {
    markInvalid(fullName);
    ok = false;
  }

  // email
  if (!isValidUniversityEmail(email.value.trim())) {
    markInvalid(email, document.getElementById('emailFeedback'));
    ok = false;
  }

  // password
  if (!isValidPassword(password.value)) {
    markInvalid(password, document.getElementById('passwordFeedback'));
    ok = false;
  }

  // selects
  if (!department.value) {
    markInvalid(department);
    ok = false;
  }
  if (!year.value) {
    markInvalid(year);
    ok = false;
  }

  if (!ok) return; // show errors, stop here

  // --- check duplicates in localStorage ---
  const users = JSON.parse(localStorage.getItem('sarUsers') || '[]');

  const emailLower = email.value.trim().toLowerCase();
  const exists = users.some(u => u.email === emailLower);
  if (exists) {
    // show inline error on email
    email.classList.add('is-invalid');
    document.getElementById('emailFeedback').textContent = 'This email is already registered.';
    document.getElementById('emailFeedback').style.display = 'block';
    return;
  }

  // --- save user (store minimal info; never store real passwords in plain text for real apps) ---
  const newUser = {
    name: fullName.value.trim(),
    email: emailLower,
    password: password.value, // okay for this front-end-only project; note the security caveat
    department: department.value,
    year: year.value,
    registeredAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('sarUsers', JSON.stringify(users));

  // clear form
  form.reset();

  // show success toast
  toast.show();

  // optional: redirect to login after short delay (uncomment if you want)
  // setTimeout(() => { window.location.href = 'login.html'; }, 1200);
});


// 1. جلب المستخدمين من LocalStorage
const users = JSON.parse(localStorage.getItem('sarUsers') || '[]');

// 2. جلب tbody الجدول
const tbody = document.querySelector('#usersTable tbody');

// 3. إنشاء الصفوف لكل مستخدم
users.forEach((user, index) => {
  const tr = document.createElement('tr');

  tr.innerHTML = `
    <td>${index + 1}</td>
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td>${user.department}</td>
    <td>${user.year}</td>
    <td>${new Date(user.registeredAt).toLocaleString()}</td>
  `;

  tbody.appendChild(tr);
});
