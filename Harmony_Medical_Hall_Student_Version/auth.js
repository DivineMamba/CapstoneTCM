// auth.js - Authentication Logic (Login & Register)

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.email.value.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem('hm_users')) || [];
    const user = users.find(u => u.email === email && u.password === loginForm.password.value);
    
    const msgEl = document.getElementById('loginMsg');
    if (!user) {
      msgEl.textContent = 'Incorrect email or password.';
      msgEl.className = 'msg error';
      return;
    }
    
    localStorage.setItem('hm_session', JSON.stringify(user.id));
    window.location.href = 'index.html';
  });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
  const msgEl = document.getElementById('registerMsg');
  const showMsg = (text) => {
    msgEl.textContent = text;
    msgEl.className = 'msg error';
  };

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = registerForm.email.value.trim().toLowerCase();
    
    if (registerForm.password.value.length < 6) return showMsg('Password must be at least 6 characters.');
    
    let users = JSON.parse(localStorage.getItem('hm_users')) || [];
    if (users.some(u => u.email === email)) return showMsg('This email is already registered. Please login.');
    
    const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const user = { 
      id: uid(), 
      name: registerForm.name.value.trim(), 
      email, 
      phone: registerForm.phone.value.trim(), 
      dob: registerForm.dob.value, 
      password: registerForm.password.value 
    };
    
    users.push(user);
    localStorage.setItem('hm_users', JSON.stringify(users));
    localStorage.setItem('hm_session', JSON.stringify(user.id));
    
    window.location.href = 'index.html';
  });
}
