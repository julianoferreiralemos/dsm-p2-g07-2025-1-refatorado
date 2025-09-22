document.addEventListener('DOMContentLoaded', () => {
   
    const profileForm = document.getElementById('profile-form');
    const passwordForm = document.getElementById('password-form');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const photoUploadInput = document.getElementById('photo-upload');
    const changePhotoBtn = document.getElementById('change-photo-btn');
    const profileImage = document.getElementById('profile-image');
    const logoutBtn = document.getElementById('logout-btn');

   
    async function fetchData(url, options = {}) {
        const token = localStorage.getItem('token');
        if (token) {
            options.headers = {
                ...options.headers,
                'Authorization': `Bearer ${token}`
            };
        }
        const response = await fetch(url, options);
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Erro na requisição: ${response.status} - ${errorText}`);
        }
        return await response.json();
    }

    
    async function loadProfileData() {
        try {
            const user = await fetchData('http://localhost:5000/api/users/profile');

            
            const userNameDisplay = document.getElementById('user-name-display');
            if (userNameDisplay) {
                userNameDisplay.textContent = user.full_name;
            }
            
            const fullNameInput = document.getElementById('fullName');
            if (fullNameInput) {
                fullNameInput.value = user.full_name;
            }

            const emailInput = document.getElementById('email');
            if (emailInput) {
                emailInput.value = user.email;
            }

            const cpfInput = document.getElementById('cpf');
            if (cpfInput) {
                cpfInput.value = user.cpf;
            }
            
            const addressInput = document.getElementById('address');
            if (addressInput) {
                addressInput.value = user.address || '';
            }

            const birthDateInput = document.getElementById('birthDate');
            if (birthDateInput && user.birth_date) {
                birthDateInput.value = user.birth_date.split('T')[0];
            }

            if (profileImage && user.profile_image) {
                profileImage.src = `http://localhost:5000/${user.profile_image}`;
            }

        } catch (error) {
            console.error('Erro ao carregar dados do perfil:', error);
            alert('Não foi possível carregar os dados do perfil. Verifique a sua conexão com a API.');
        }
    }

   
    async function updateProfile(event) {
        event.preventDefault();
        const data = {
          
            full_name: document.getElementById('fullName').value,
            birth_date: document.getElementById('birthDate').value,
            address: document.getElementById('address').value
        };
    
        try {
            await fetchData('http://localhost:5000/api/users/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            alert('Perfil atualizado com sucesso!');
            location.reload();
        } catch (error) {
            console.error('Erro ao atualizar perfil:', error);
            alert('Erro ao salvar alterações. Tente novamente.');
        }
    }

  
    async function changePassword(event) {
        event.preventDefault();
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (newPassword !== confirmPassword) {
            alert('A nova senha e a confirmação não coincidem.');
            return;
        }

        try {
            await fetchData('http://localhost:5000/api/users/change-password', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentPassword, newPassword })
            });
            alert('Senha alterada com sucesso!');
            passwordForm.reset();
        } catch (error) {
            // console.error('Erro ao mudar a senha:', error);
            alert(error);
        }
    }

 
    async function uploadPhoto() {
        const file = photoUploadInput.files[0];
        if (!file) {
            alert('Por favor, selecione uma foto.');
            return;
        }

        const formData = new FormData();
        formData.append('profile_image', file);

        try {
            const result = await fetchData('http://localhost:5000/api/users/upload-photo', {
                method: 'POST',
                body: formData
            });
            
            if (result.profile_image) {
                profileImage.src = `http://localhost:5000/${result.profile_image}`;
                alert('Foto de perfil atualizada com sucesso!');
            }
        } catch (error) {
            console.error('Erro no upload da foto:', error);
            alert('Erro ao subir a foto. Tente novamente.');
        }
    }

   
    if (profileForm) {
        profileForm.addEventListener('submit', updateProfile);
    }
    if (passwordForm) {
        passwordForm.addEventListener('submit', changePassword);
    }
    if (changePhotoBtn) {
        changePhotoBtn.addEventListener('click', () => photoUploadInput.click());
    }
    if (photoUploadInput) {
        photoUploadInput.addEventListener('change', uploadPhoto);
    }
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            window.location.href = 'login.html';
        });
    }


    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetTab = btn.dataset.tab;
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === targetTab) {
                    content.classList.add('active');
                }
            });
        });
    });


    loadProfileData();
});