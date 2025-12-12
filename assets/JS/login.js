document.addEventListener('DOMContentLoaded', () => {

  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const toggleIcon = document.querySelector('.password-icon');

  // Show/Hide password
  toggleIcon.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    toggleIcon.classList.toggle('fa-eye-slash');
  });

  // Login form submit
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('sarUsers') || '[]');
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    const user = users.find(u => u.email === email);

    if (!user) {
      alert('Email not found!');
      return;
    }

    if (user.password !== password) {
      alert('Incorrect password!');
      return;
    }

    alert(`Welcome, ${user.name}!`);

    // Save logged in user
    localStorage.setItem('loggedInUser', JSON.stringify(user));

    // Redirect to home.html بعد ظهور الـ alert
    window.location.href = 'index.html';
  });

});
