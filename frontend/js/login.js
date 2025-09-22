const loginForm = document.getElementById('loginForm');

if (loginForm) {
  const onlyDigits = (v) => v.replace(/\D/g, '');
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cpf = document.getElementById('loginCpf').value;
    const password = document.getElementById('loginPassword').value;

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ cpf: onlyDigits(cpf), password })
      });

      const data = await response.json();

      if (response.ok) {
        alert('Login successful!');
        localStorage.setItem('token', data.token);
        window.location.href = 'index.html';
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred.');
    }
  });
}
