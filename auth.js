// Authentication Script

// Form Validation and Submission
document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  // Login Form Handler
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
    setupPasswordToggle('togglePassword', 'password');
    setupRememberMe();
  }

  // Signup Form Handler
  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
    setupPasswordToggle('togglePassword', 'password');
    setupPasswordToggle('togglePasswordConfirm', 'confirmPassword');
    setupPasswordStrength();
  }
});

// Login Handler
function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const rememberMe = document.getElementById('rememberMe').checked;

  // Clear previous errors
  clearErrors();

  // Validation
  if (!email) {
    showError('emailError', 'Email is required');
    return;
  }

  if (!validateEmail(email)) {
    showError('emailError', 'Invalid email format');
    return;
  }

  if (!password) {
    showError('passwordError', 'Password is required');
    return;
  }

  if (password.length < 6) {
    showError('passwordError', 'Password must be at least 6 characters');
    return;
  }

  // Demo credentials check
  if (email === 'demo@pharmacare.com' && password === 'Demo@123') {
    // Store user data
    const userData = {
      email: email,
      name: 'John Doe',
      role: 'patient',
      loginTime: new Date().toISOString()
    };

    localStorage.setItem('user', JSON.stringify(userData));

    if (rememberMe) {
      localStorage.setItem('rememberEmail', email);
    }

    // Show success message
    showSuccessMessage('Login successful! Redirecting...');

    // Redirect to dashboard
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
  } else {
    showErrorMessage('Invalid email or password');
  }
}

// Signup Handler
function handleSignup(e) {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const userType = document.querySelector('input[name="userType"]:checked').value;
  const termsAccepted = document.getElementById('terms').checked;

  // Clear previous errors
  clearErrors();

  // Validation
  if (!fullName) {
    showError('nameError', 'Full name is required');
    return;
  }

  if (fullName.length < 3) {
    showError('nameError', 'Full name must be at least 3 characters');
    return;
  }

  if (!email) {
    showError('emailError', 'Email is required');
    return;
  }

  if (!validateEmail(email)) {
    showError('emailError', 'Invalid email format');
    return;
  }

  if (!phone) {
    showError('phoneError', 'Phone number is required');
    return;
  }

  if (!validatePhone(phone)) {
    showError('phoneError', 'Invalid phone number');
    return;
  }

  if (!password) {
    showError('passwordError', 'Password is required');
    return;
  }

  if (password.length < 6) {
    showError('passwordError', 'Password must be at least 6 characters');
    return;
  }

  if (!confirmPassword) {
    showError('confirmPasswordError', 'Please confirm your password');
    return;
  }

  if (password !== confirmPassword) {
    showError('confirmPasswordError', 'Passwords do not match');
    return;
  }

  if (!termsAccepted) {
    showError('termsError', 'You must accept the terms and conditions');
    return;
  }

  // Check if email already exists
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
  if (existingUsers.some(user => user.email === email)) {
    showErrorMessage('Email already registered');
    return;
  }

  // Create new user
  const newUser = {
    id: Date.now(),
    fullName: fullName,
    email: email,
    phone: phone,
    password: password, // In production, this should be hashed
    userType: userType,
    createdAt: new Date().toISOString()
  };

  // Save to localStorage
  existingUsers.push(newUser);
  localStorage.setItem('users', JSON.stringify(existingUsers));

  // Auto login after signup
  const userData = {
    email: email,
    name: fullName,
    role: userType,
    loginTime: new Date().toISOString()
  };

  localStorage.setItem('user', JSON.stringify(userData));

  showSuccessMessage('Account created successfully! Redirecting...');

  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1500);
}

// Password Toggle
function setupPasswordToggle(toggleId, inputId) {
  const toggle = document.getElementById(toggleId);
  const input = document.getElementById(inputId);

  if (!toggle || !input) return;

  toggle.addEventListener('click', function() {
    const type = input.type === 'password' ? 'text' : 'password';
    input.type = type;
    toggle.classList.toggle('fa-eye');
    toggle.classList.toggle('fa-eye-slash');
  });
}

// Password Strength Meter
function setupPasswordStrength() {
  const passwordInput = document.getElementById('password');
  const strengthMeter = document.getElementById('passwordStrength');

  if (!passwordInput || !strengthMeter) return;

  passwordInput.addEventListener('input', function() {
    const strength = calculatePasswordStrength(this.value);
    strengthMeter.className = 'password-strength ' + strength.level;
  });
}

function calculatePasswordStrength(password) {
  let strength = 0;

  if (password.length >= 6) strength++;
  if (password.length >= 10) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[!@#$%^&*]/.test(password)) strength++;

  const levels = ['weak', 'fair', 'good', 'strong', 'strong'];
  return {
    score: strength,
    level: levels[strength] || 'weak'
  };
}

// Remember Me
function setupRememberMe() {
  const rememberCheckbox = document.getElementById('rememberMe');
  const emailInput = document.getElementById('email');

  // Load remembered email
  const rememberedEmail = localStorage.getItem('rememberEmail');
  if (rememberedEmail) {
    emailInput.value = rememberedEmail;
    rememberCheckbox.checked = true;
  }

  rememberCheckbox.addEventListener('change', function() {
    if (this.checked) {
      localStorage.setItem('rememberEmail', emailInput.value);
    } else {
      localStorage.removeItem('rememberEmail');
    }
  });
}

// Error Handling
function showError(elementId, message) {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = message;
    element.style.display = 'block';
  }
}

function showErrorMessage(message) {
  const errorDiv = document.getElementById('errorMessage');
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
      errorDiv.style.display = 'none';
    }, 5000);
  }
}

function showSuccessMessage(message) {
  const successDiv = document.getElementById('successMessage');
  if (successDiv) {
    successDiv.textContent = message;
    successDiv.style.display = 'block';
  }
}

function clearErrors() {
  const errors = document.querySelectorAll('.error-text');
  errors.forEach(error => {
    error.textContent = '';
    error.style.display = 'none';
  });

  const errorMessage = document.getElementById('errorMessage');
  if (errorMessage) {
    errorMessage.style.display = 'none';
  }
}

// Validation Functions
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  const re = /^[0-9]{10}$/;
  return re.test(phone.replace(/\D/g, ''));
}

// Prevent form submission on Enter in input fields
document.addEventListener('DOMContentLoaded', function() {
  const inputs = document.querySelectorAll('.auth-form input[type="text"], .auth-form input[type="email"], .auth-form input[type="tel"], .auth-form input[type="password"]');
  inputs.forEach(input => {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const form = this.closest('form');
        form.dispatchEvent(new Event('submit'));
      }
    });
  });
});
