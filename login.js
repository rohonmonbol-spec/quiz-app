const loginBtn = document.getElementById('loginBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorFeedback = document.getElementById('error-feedback');

loginBtn.addEventListener('click', (event) => {
  event.preventDefault();
  errorFeedback.textContent = '';
  const email = emailInput.value;
  const password = passwordInput.value;

  if (!email || !password) {
    errorFeedback.textContent = '> ERROR: CREDENTIALS_MISSING';
    return;
  }

  loginBtn.disabled = true;
  loginBtn.textContent = 'EXECUTING_AUTH_PROTOCOL...';

  // Simulate network delay
  setTimeout(() => {
    if (email === 'admin@example.com' && password === 'password') {
      localStorage.setItem('jwtToken', 'fake-jwt-token-for-admin');
      localStorage.setItem('refreshToken', 'fake-refresh-token-for-admin');
      window.location.replace('index.html');
    } else {
      errorFeedback.textContent = '> ACCESS_DENIED: INVALID_IDENTITY_TOKEN';
      loginBtn.disabled = false;
      loginBtn.textContent = 'ESTABLISH_CONNECTION';
    }
  }, 1200);
});

passwordInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') loginBtn.click();
});
