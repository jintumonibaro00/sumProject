function switchTab(role,btn){
  document.querySelectorAll('.tab-btn').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
}

function handleLogin(e){
  e.preventDefault();
  const isAdmin=document.querySelector('.tab-btn.active').textContent.trim()==='Admin';
  window.location.href=isAdmin?'pages/admin/dashboard.html':'pages/member/dashboard.html';
}

function handleRegister(e){
  e.preventDefault();
  alert('Registration successful! Please login.');
  showLogin();
}

function showRegister(){
  document.getElementById('loginCard').style.display='none';
  document.getElementById('registerCard').style.display='block';
}

function showLogin(){
  document.getElementById('registerCard').style.display='none';
  document.getElementById('loginCard').style.display='block';
}
