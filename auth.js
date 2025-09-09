// Simple Auth using localStorage (for internship demo only)
const suForm = document.getElementById('signup-form');
const liForm = document.getElementById('login-form');
const showLogin = document.getElementById('show-login');
const showSignup = document.getElementById('show-signup');
const feedback = document.getElementById('auth-feedback');
const welcome = document.getElementById('welcome');
const authCard = document.getElementById('auth-card');
const formsDiv = document.getElementById('forms');
const userEmailP = document.getElementById('user-email');
const welcomeMsg = document.getElementById('welcome-msg');
const logoutBtn = document.getElementById('logout-btn');

function getUsers(){ return JSON.parse(localStorage.getItem('users')||'[]') }
function saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)) }

function show(el){ el.classList.remove('hidden') }
function hide(el){ el.classList.add('hidden') }

showLogin.addEventListener('click', e=>{e.preventDefault(); hide(suForm); show(liForm); feedback.textContent=''})
showSignup.addEventListener('click', e=>{e.preventDefault(); hide(liForm); show(suForm); feedback.textContent=''})

suForm.addEventListener('submit', e=>{
  e.preventDefault();
  const email = document.getElementById('su-email').value.trim().toLowerCase();
  const pw = document.getElementById('su-password').value;
  const pw2 = document.getElementById('su-password2').value;
  if(!email || !pw) return feedback.textContent='Please fill fields';
  if(pw.length < 6) return feedback.textContent='Password must be at least 6 characters';
  if(pw !== pw2) return feedback.textContent='Passwords do not match';
  const users = getUsers();
  if(users.some(u=>u.email===email)) return feedback.textContent='Email already exists';
  users.push({email, password: pw});
  saveUsers(users);
  feedback.style.color='green'; feedback.textContent='Account created — you can log in';
  suForm.reset();
  hide(suForm); show(liForm);
});

liForm.addEventListener('submit', e=>{
  e.preventDefault();
  const email = document.getElementById('li-email').value.trim().toLowerCase();
  const pw = document.getElementById('li-password').value;
  const users = getUsers();
  const user = users.find(u=>u.email===email && u.password===pw);
  if(!user){ feedback.style.color='red'; feedback.textContent='Invalid credentials'; return; }
  // mark logged in
  localStorage.setItem('currentUser', JSON.stringify({email}));
  renderLoggedIn();
});

function renderLoggedIn(){
  const current = JSON.parse(localStorage.getItem('currentUser')||'null');
  if(!current){ hide(welcome); show(formsDiv); return; }
  hide(formsDiv);
  show(welcome);
  welcomeMsg.textContent = 'Welcome back!';
  userEmailP.textContent = current.email;
  feedback.textContent='';
}

logoutBtn.addEventListener('click', ()=>{
  localStorage.removeItem('currentUser');
  renderLoggedIn();
});

// initial
renderLoggedIn();
