const signupBtn = document.getElementById('signupBtn');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorFeedback = document.getElementById('error-feedback');

signupBtn.addEventListener('click', (event) => {
  event.preventDefault();
  errorFeedback.textContent = '';
  const name = nameInput.value;
  const email = emailInput.value;
  const password = passwordInput.value;

  if (!name || !email || !password) {
    errorFeedback.textContent = '> ERROR: FIELD_DATA_INCOMPLETE';
    return;
  }

  signupBtn.disabled = true;
  signupBtn.textContent = 'PROVISIONING_IDENTITY...';

  // Simulate network delay
  setTimeout(() => {
    if (email !== 'existing@example.com') {
      localStorage.setItem('jwtToken', `fake-jwt-token-for-${email.split('@')[0]}`);
      localStorage.setItem('refreshToken', `fake-refresh-token-for-${email.split('@')[0]}`);
      window.location.replace('index.html');
    } else {
      errorFeedback.textContent = '> COLLISION: IDENTITY_ALREADY_EXISTS';
      signupBtn.disabled = false;
      signupBtn.textContent = 'REGISTER_IDENTITY';
    }
  }, 1200);
});

passwordInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') signupBtn.click();
});
