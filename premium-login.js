// Premium Login Script - Role Based Authentication

// Role Credentials Database
const roleCredentials = {
  admin: {
    email: 'admin@pharmacare.com',
    password: 'Admin@123',
    name: 'Admin',
    role: 'admin',
    icon: 'fas fa-crown',
    color: '#f39c12',
    gradient: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
    description: 'Manage users, inventory & reports'
  },
  patient: {
    email: 'patient@pharmacare.com',
    password: 'Patient@123',
    name: 'John Doe',
    role: 'patient',
    icon: 'fas fa-user',
    color: '#667eea',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    description: 'Order medicines & manage health'
  },
  pharmacist: {
    email: 'pharmacist@pharmacare.com',
    password: 'Pharmacist@123',
    name: 'Pharmacist',
    role: 'pharmacist',
    icon: 'fas fa-pills',
    color: '#1abc9c',
    gradient: 'linear-gradient(135deg, #1abc9c 0%, #16a085 100%)',
    description: 'Manage inventory & prescriptions'
  },
  doctor: {
    email: 'doctor@pharmacare.com',
    password: 'Doctor@123',
    name: 'Dr. Rajesh Kumar',
    role: 'doctor',
    icon: 'fas fa-stethoscope',
    color: '#e74c3c',
    gradient: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
    description: 'Manage patients & prescriptions'
  }
};

// Initialize Premium Login
document.addEventListener('DOMContentLoaded', function() {
  setupRoleSelection();
  setupBackButton();
});

// Setup Role Selection
function setupRoleSelection() {
  const roleCards = document.querySelectorAll('.role-card');

  roleCards.forEach(card => {
    const selectBtn = card.querySelector('.role-select-btn');
    
    selectBtn.addEventListener('click', function() {
      const role = card.getAttribute('data-role');
      selectRole(role);
    });
  });
}

// Select Role and Show Login
function selectRole(role) {
  const credentials = roleCredentials[role];

  if (!credentials) return;

  // Hide role selection, show login
  document.getElementById('roleSelectionScreen').style.display = 'none';
  document.getElementById('loginContainer').style.display = 'flex';

  // Update UI with role-specific styling
  updateLoginUI(role, credentials);

  // Update login form
  setupLoginForm(role, credentials);

  // Show back button
  document.getElementById('backToRoleBtn').style.display = 'block';
}

// Update Login UI for Role
function updateLoginUI(role, credentials) {
  // Update role badge
  const roleBadge = document.getElementById('roleBadge');
  const roleBadgeIcon = document.getElementById('roleBadgeIcon');
  const roleBadgeText = document.getElementById('roleBadgeText');

  roleBadge.style.display = 'flex';
  roleBadgeIcon.className = credentials.icon;
  roleBadgeText.textContent = credentials.role.toUpperCase();
  roleBadge.style.background = credentials.gradient;

  // Update login title
  document.getElementById('loginTitle').textContent = `${credentials.name} Login`;
  document.getElementById('loginSubtitle').textContent = credentials.description;

  // Update demo credentials display
  document.getElementById('demoCred').innerHTML = `Email: <code>${credentials.email}</code>`;
  document.getElementById('demoPwd').innerHTML = `Password: <code>${credentials.password}</code>`;

  // Update submit button styling
  const submitBtn = document.querySelector('.auth-btn');
  if (submitBtn) {
    submitBtn.style.background = credentials.gradient;
  }

  // Add role-specific styling to auth-box
  const authBox = document.getElementById('authBox');
  authBox.setAttribute('data-role', role);
}

// Setup Login Form for Role
function setupLoginForm(role, credentials) {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');

  // Pre-fill with demo credentials
  emailInput.placeholder = `e.g., ${credentials.email}`;
  passwordInput.placeholder = `e.g., ${credentials.password}`;

  // Store selected role
  loginForm.setAttribute('data-role', role);

  // Update form submission
  loginForm.onsubmit = function(e) {
    handleRoleLogin(e, role, credentials);
  };
}

// Handle Role-Based Login
function handleRoleLogin(e, role, credentials) {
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

  // Check credentials
  if (email === credentials.email && password === credentials.password) {
    // Store user data with role
    const userData = {
      email: email,
      name: credentials.name,
      role: role,
      loginTime: new Date().toISOString(),
      isPremium: true
    };

    localStorage.setItem('user', JSON.stringify(userData));

    if (rememberMe) {
      localStorage.setItem('rememberEmail', email);
      localStorage.setItem('rememberedRole', role);
    }

    // Show success message
    showSuccessMessage(`Welcome ${credentials.name}! Redirecting to dashboard...`);

    // Redirect to dashboard
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
  } else {
    showErrorMessage(`Invalid ${role} credentials. Please try again.`);
  }
}

// Setup Back to Role Selection
function setupBackButton() {
  const backBtn = document.getElementById('backToRoleBtn');

  if (backBtn) {
    backBtn.addEventListener('click', function() {
      // Hide login, show role selection
      document.getElementById('loginContainer').style.display = 'none';
      document.getElementById('roleSelectionScreen').style.display = 'flex';

      // Reset form
      document.getElementById('loginForm').reset();
      clearErrors();

      // Hide back button
      backBtn.style.display = 'none';
    });
  }
}

// Validation Functions
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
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

// Load Remembered Role
document.addEventListener('DOMContentLoaded', function() {
  const rememberedRole = localStorage.getItem('rememberedRole');
  
  if (rememberedRole && roleCredentials[rememberedRole]) {
    // Auto-select remembered role after a delay
    setTimeout(() => {
      const credentials = roleCredentials[rememberedRole];
      const emailInput = document.getElementById('email');
      
      if (emailInput) {
        emailInput.value = localStorage.getItem('rememberEmail') || '';
      }

      selectRole(rememberedRole);
    }, 500);
  }
});

// Setup Password Toggle
document.addEventListener('DOMContentLoaded', function() {
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');

  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
      const type = passwordInput.type === 'password' ? 'text' : 'password';
      passwordInput.type = type;
      togglePassword.classList.toggle('fa-eye');
      togglePassword.classList.toggle('fa-eye-slash');
    });
  }
});

// Setup Remember Me
document.addEventListener('DOMContentLoaded', function() {
  const rememberCheckbox = document.getElementById('rememberMe');
  const emailInput = document.getElementById('email');

  if (rememberCheckbox && emailInput) {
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
        localStorage.removeItem('rememberedRole');
      }
    });
  }
});
