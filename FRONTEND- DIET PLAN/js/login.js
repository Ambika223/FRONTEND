// Login Page JavaScript - WITH API CALLS
document.addEventListener('DOMContentLoaded', function() {
    console.log('Login page loaded successfully');
    
    // Tab switching
    const loginTabBtn = document.getElementById('loginTabBtn');
    const signupTabBtn = document.getElementById('signupTabBtn');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const switchToLoginLink = document.getElementById('switchToLoginLink');
    
    // Login tab click
    if (loginTabBtn) {
        loginTabBtn.addEventListener('click', function() {
            loginTabBtn.classList.add('active');
            signupTabBtn.classList.remove('active');
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
        });
    }
    
    // Signup tab click
    if (signupTabBtn) {
        signupTabBtn.addEventListener('click', function() {
            signupTabBtn.classList.add('active');
            loginTabBtn.classList.remove('active');
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
        });
    }
    
    // Switch to login link
    if (switchToLoginLink) {
        switchToLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginTabBtn.click();
        });
    }
    
    // Toggle password visibility
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    const toggleSignupPassword = document.getElementById('toggleSignupPassword');
    const loginPassword = document.getElementById('loginPassword');
    const signupPassword = document.getElementById('signupPassword');
    
    if (toggleLoginPassword && loginPassword) {
        toggleLoginPassword.addEventListener('click', function() {
            if (loginPassword.type === 'password') {
                loginPassword.type = 'text';
                this.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                loginPassword.type = 'password';
                this.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
    }
    
    if (toggleSignupPassword && signupPassword) {
        toggleSignupPassword.addEventListener('click', function() {
            if (signupPassword.type === 'password') {
                signupPassword.type = 'text';
                this.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                signupPassword.type = 'password';
                this.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
    }
    
    // ==================== LOGIN FORM SUBMISSION WITH API ====================
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('Login form submitted - Making API call');
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            try {
                // Show loading
                const submitBtn = loginForm.querySelector('.btn-primary');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
                submitBtn.disabled = true;
                
                // API Call to backend
                const response = await fetch('http://localhost:8080/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                });
                
                const data = await response.json();
                
                if (response.ok && data.success) {
                    // Success
                    localStorage.setItem('userLoggedIn', 'true');
                    localStorage.setItem('userName', data.data.fullName || email.split('@')[0]);
                    localStorage.setItem('userEmail', email);
                    localStorage.setItem('userId', data.data.id);
                    if (rememberMe) {
                        localStorage.setItem('rememberMe', 'true');
                    }
                    
                    alert('Login successful!');
                    window.location.href = 'dashboard.html';
                } else {
                    alert(data.message || 'Login failed');
                }
                
            } catch (error) {
                console.error('Login error:', error);
                alert('Error connecting to server. Please check if backend is running on port 8080.');
            } finally {
                // Reset button
                const submitBtn = loginForm.querySelector('.btn-primary');
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login to Dashboard';
                    submitBtn.disabled = false;
                }
            }
        });
    }
    
    // ==================== SIGNUP FORM SUBMISSION WITH API ====================
    if (signupForm) {
        signupForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('Signup form submitted - Making API call');
            
            // Get form values
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const age = document.getElementById('age').value;
            const gender = document.getElementById('gender').value;
            const terms = document.getElementById('terms').checked;
            
            // Validation
            if (!name || !email || !phone || !password || !confirmPassword || !age || !gender) {
                alert('Please fill in all required fields');
                return;
            }
            
            if (!terms) {
                alert('Please accept the terms and conditions');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }
            
            if (age < 10 || age > 100) {
                alert('Age must be between 10 and 100');
                return;
            }
            
            try {
                // Show loading
                const submitBtn = signupForm.querySelector('.btn-primary');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
                submitBtn.disabled = true;
                
                // API Call to backend
                const response = await fetch('http://localhost:8080/api/auth/signup', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        fullName: name,
                        email: email,
                        password: password,
                        phoneNumber: phone,
                        age: parseInt(age),
                        gender: gender
                    })
                });
                
                const data = await response.json();
                
                if (response.ok && data.success) {
                    // Success
                    localStorage.setItem('userLoggedIn', 'true');
                    localStorage.setItem('userName', name);
                    localStorage.setItem('userEmail', email);
                    localStorage.setItem('userPhone', phone);
                    localStorage.setItem('userAge', age);
                    localStorage.setItem('userGender', gender);
                    localStorage.setItem('userId', data.data.id);
                    
                    alert('Account created successfully!');
                    window.location.href = 'dashboard.html';
                } else {
                    alert(data.message || 'Signup failed');
                }
                
            } catch (error) {
                console.error('Signup error:', error);
                alert('Error connecting to server. Please check: 1. Backend is running (mvn spring-boot:run) 2. MySQL is running 3. Database exists');
            } finally {
                // Reset button
                const submitBtn = signupForm.querySelector('.btn-primary');
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fas fa-user-plus"></i> Create Account';
                    submitBtn.disabled = false;
                }
            }
        });
    }
    
    // Social login buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Social login would be implemented in production');
        });
    });
    
    // Forgot password
    const forgotPassword = document.querySelector('.forgot-password');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', function(e) {
            e.preventDefault();
            const email = prompt('Please enter your email address to reset password:');
            if (email) {
                alert(`Password reset link would be sent to ${email} in a real application`);
            }
        });
    }
    
    // Demo functions for testing
    window.demoLogin = function() {
        document.getElementById('loginEmail').value = 'test@example.com';
        document.getElementById('loginPassword').value = 'password123';
        loginTabBtn.click();
    };
    
    window.demoSignup = function() {
        document.getElementById('signupName').value = 'Demo User';
        document.getElementById('signupEmail').value = 'demo@example.com';
        document.getElementById('signupPhone').value = '9876543210';
        document.getElementById('signupPassword').value = 'password123';
        document.getElementById('confirmPassword').value = 'password123';
        document.getElementById('age').value = '25';
        document.getElementById('gender').value = 'male';
        document.getElementById('terms').checked = true;
        signupTabBtn.click();
    };
    
    console.log('Login page initialization complete');
});