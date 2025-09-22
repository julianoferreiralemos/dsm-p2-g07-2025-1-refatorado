const signupForm = document.getElementById('signupForm');

if (signupForm) {
  function onlyDigits(value) { return value.replace(/\D/g, ''); }
  function isValidCpf(cpf) {
    cpf = onlyDigits(cpf);
    if (!cpf || cpf.length !== 11 || /^([0-9])\1{10}$/.test(cpf)) return false;
    let sum = 0; let rest;
    for (let i = 1; i <= 9; i++) sum += parseInt(cpf.substring(i-1, i)) * (11 - i);
    rest = (sum * 10) % 11; if (rest === 10 || rest === 11) rest = 0; if (rest !== parseInt(cpf.substring(9, 10))) return false;
    sum = 0; for (let i = 1; i <= 10; i++) sum += parseInt(cpf.substring(i-1, i)) * (12 - i);
    rest = (sum * 10) % 11; if (rest === 10 || rest === 11) rest = 0; return rest === parseInt(cpf.substring(10, 11));
  }
  function isStrongPassword(pwd) {
    return /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd) && pwd.length >= 8;
  }

  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const birthDate = document.getElementById('birthDate').value;
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!isValidCpf(cpf)) { alert('CPF inválido.'); return; }
    if (!isStrongPassword(password)) { alert('Senha fraca. Use ao menos 8 caracteres, 1 maiúscula, 1 número e 1 símbolo.'); return; }
    if (password !== confirmPassword) { alert('As senhas não conferem.'); return; }

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fullName, birthDate, email, address, cpf: onlyDigits(cpf), password })
      });

      const data = await response.json();

      if (response.ok) {
        alert('Signup successful!');
        window.location.href = 'login.html';
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred.');
    }
  });
}
