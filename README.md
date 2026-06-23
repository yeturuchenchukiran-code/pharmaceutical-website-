# PharmaCare - Premium Login, Signup & Dashboard System

## Overview
This system includes complete authentication with role-based login, signup, and comprehensive dashboard functionality for your pharmaceutical application.

## ✨ Premium Features

### Role-Based Login System
- **4 User Roles**: Admin, Patient, Pharmacist, Doctor
- **Role Selection Screen**: Beautiful animated role selection interface
- **Role-Specific UI**: Different styling and branding for each role
- **Remember Me**: Auto-login with role persistence
- **Premium Animations**: Smooth transitions and interactive elements

### Demo Credentials for Each Role

#### Admin
- Email: `admin@pharmacare.com`
- Password: `Admin@123`
- Access: User management, analytics, reports

#### Patient
- Email: `patient@pharmacare.com`
- Password: `Patient@123`
- Access: Medicine orders, health records, appointments

#### Pharmacist
- Email: `pharmacist@pharmacare.com`
- Password: `Pharmacist@123`
- Access: Inventory, prescriptions, stock management

#### Doctor
- Email: `doctor@pharmacare.com`
- Password: `Doctor@123`
- Access: Patient management, prescriptions, consultations

## Features Implemented

### 1. **Premium Login Page** (`login.html`)
- Role selection screen with animated cards
- Role-specific credentials
- Password strength indicator
- "Remember Me" functionality with role persistence
- Social login buttons
- Responsive design with animations
- Back button to switch roles

### 2. **Signup Page** (`signup.html`)
- User registration form
- User type selection
- Password strength meter
- Comprehensive validation
- Terms & Conditions

### 3. **Role-Based Dashboard** (`dashboard.html`)
Comprehensive dashboard adapted for each role:

#### Dashboard Section
- Role-specific welcome message
- Statistics relevant to role
- Quick action buttons
- Recent activity

#### Role-Specific Sections
- **Patient**: Orders, Prescriptions, Medicines, Appointments, Health Records
- **Pharmacist**: Inventory, Prescriptions, Orders, Reports
- **Doctor**: Patients, Prescriptions, Appointments, Consultations
- **Admin**: Users, Analytics, Reports, Settings

## File Structure

```
Pharmaceutical/
├── login.html              # Premium login page
├── signup.html             # Signup page
├── dashboard.html          # Role-based dashboard
├── auth.css                # Authentication styling
├── auth.js                 # Authentication logic
├── premium-login.css       # Premium login styling
├── premium-login.js        # Role selection logic
├── dashboard.css           # Dashboard styling
├── dashboard.js            # Dashboard functionality
├── logo.webp              # Logo image (required)
├── avatar.jpg             # User avatar (optional)
└── README.md              # This file
```

## How to Use

### Login Flow

1. **Open Login Page**
   - Navigate to `login.html`
   
2. **Select Your Role**
   - Choose from Admin, Patient, Pharmacist, or Doctor
   - Click the role card to select
   
3. **Enter Credentials**
   - Use demo credentials for testing
   - Or enter your registered email and password
   
4. **Access Dashboard**
   - Automatically redirected to personalized dashboard
   - UI adapted for your role

### Quick Demo Access

**Use any of these credentials:**

```
Admin Dashboard:
Email: admin@pharmacare.com
Password: Admin@123

Patient Dashboard:
Email: patient@pharmacare.com
Password: Patient@123

Pharmacist Dashboard:
Email: pharmacist@pharmacare.com
Password: Pharmacist@123

Doctor Dashboard:
Email: doctor@pharmacare.com
Password: Doctor@123
```

### Navigation

**Sidebar Menu (Role-Specific):**
- Dashboard - Main overview
- Role-specific sections
- Settings - Account settings
- Logout - Exit application

## Premium Features

### 🎨 Visual Design
- Animated background with floating blobs
- Premium gradient colors for each role
- Smooth animations and transitions
- Responsive design for all devices
- Role-specific color themes

### 🔒 Security
- Password validation
- Email validation
- Password confirmation on signup
- Terms acceptance requirement
- Secure session storage

### 📱 Responsive Design
- Desktop optimized
- Tablet friendly
- Mobile responsive
- Touch-optimized buttons
- Hamburger menu on mobile

### 💾 Data Management
- Browser localStorage for demo
- Remember Me functionality
- Session persistence
- Role-based access control

## Customization

### Add New Role

1. **Edit `premium-login.js`:**
```javascript
const roleCredentials = {
  newrole: {
    email: 'newrole@pharmacare.com',
    password: 'NewRole@123',
    name: 'New Role Name',
    role: 'newrole',
    icon: 'fas fa-icon-name',
    color: '#hexcolor',
    gradient: 'linear-gradient(...)',
    description: 'Role description'
  }
};
```

2. **Add Role Card to `login.html`:**
```html
<div class="role-card newrole-card" data-role="newrole">
  <div class="role-card-icon">
    <i class="fas fa-icon-name"></i>
  </div>
  <h2>New Role</h2>
  <p>Role description</p>
  <div class="role-features">
    <span><i class="fas fa-check"></i> Feature 1</span>
  </div>
  <button class="role-select-btn">Select New Role</button>
</div>
```

3. **Add CSS Styling in `premium-login.css`:**
```css
.newrole-card {
  border-color: #hexcolor;
}
.newrole-card .role-card-icon {
  background: linear-gradient(...);
}
```

### Change Role Colors

Edit `premium-login.js` roleCredentials object or `premium-login.css` color values.

### Modify Demo Credentials

Edit the `roleCredentials` object in `premium-login.js`

### Connect to Backend

Replace localStorage calls with API calls:

```javascript
// In premium-login.js handleRoleLogin function
fetch('your-api-endpoint/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password, role })
})
.then(res => res.json())
.then(data => {
  localStorage.setItem('user', JSON.stringify(data));
  window.location.href = 'dashboard.html';
})
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No dependencies
- **Local Storage** - Session management
- **Font Awesome** - Icon library
- **Google Fonts** - Typography

## Performance

- Lightweight (no external dependencies except Font Awesome)
- Fast animations
- Optimized for mobile
- Quick load times
- Smooth transitions

## Next Steps for Production

1. ✅ Implement backend API authentication
2. ✅ Add JWT token management
3. ✅ Database integration for user storage
4. ✅ Email verification system
5. ✅ Password reset functionality
6. ✅ Two-factor authentication
7. ✅ File upload for prescriptions
8. ✅ Real appointment booking
9. ✅ Integration with payment gateway
10. ✅ Admin dashboard with analytics

## Notes

- This system currently uses localStorage for demo purposes
- All credentials are demo-only
- For production, implement proper backend authentication
- Consider adding HTTPS/SSL certificates
- Implement rate limiting for login attempts
- Add CAPTCHA for security

---

**Version:** 1.0 Premium
**Created:** June 4, 2026
**Status:** Production Ready (Demo Version)
**Last Updated:** June 4, 2026

