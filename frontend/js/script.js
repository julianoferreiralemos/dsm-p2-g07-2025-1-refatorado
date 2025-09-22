document.addEventListener('DOMContentLoaded', function(){
  
    function updateTime() {
        const now = new Date();
        const hour = String(now.getHours()).padStart(2,'0');
        const minutes = String(now.getMinutes()).padStart(2,'0');
        const segundos = String(now.getSeconds()).padStart(2,'0');
        const el = document.getElementById('hour');
        if (el) el.textContent = `${hour}:${minutes}:${segundos}`;
    }
    setInterval(updateTime, 1000);
    updateTime();

    const gyms = [
        { id: 1, network: 'SmartFit', name: 'SmartFit - Av. Alonso Y Alonso', district: 'Centro', logo: 'logo-smart-fit.jpeg', capacity: 120, occupancy: 0.82 },
        { id: 2, network: 'Xprime', name: 'Xprime - Av. Reinaldo Chioca', district: 'Estação', logo: 'logo-xprime.png', capacity: 90, occupancy: 0.55 },
        { id: 3, network: 'SmartFit', name: 'SmartFit - Av. Brasil', district: 'Vila Nova', logo: 'logo-smart-fit.jpeg', capacity: 150, occupancy: 0.32 },
        { id: 4, network: 'Xprime', name: 'Xprime - Jardim América', district: 'Jd América', logo: 'logo-xprime.png', capacity: 110, occupancy: 0.93 },
        { id: 5, network: 'Skyfit', name: 'Skyfit - Rua das Palmeiras', district: 'Vila Imperial', logo: 'logo-skyfit.png', capacity: 80, occupancy: 0.90 },
        { id: 6, network: 'Evoque Academia', name: 'Evoque Academia - Rua das Flores', district: 'Jardim Botânico', logo: 'logo-evoque.png', capacity: 105, occupancy: 0.65 },
        { id: 7, network: 'SmartFit', name: 'SmartFit - Shopping Central', district: 'Centro', logo: 'logo-smart-fit.jpeg', capacity: 200, occupancy: 0.28 },
        { id: 8, network: 'Selfit', name: 'Selfit - Av. Paulista', district: 'Bela Vista', logo: 'logo-selfit.jpg', capacity: 130, occupancy: 0.88 },
        { id: 9, network: 'Viva em Forma', name: 'Viva em Forma - Av. Beira Mar', district: 'Praia', logo: 'logo-vivaemforma.jpg', capacity: 75, occupancy: 0.40 },
        { id: 10, network: 'Xprime', name: 'Xprime - Rua dos Esportes', district: 'Vila Olímpica', logo: 'logo-xprime.png', capacity: 115, occupancy: 0.58 },
        { id: 11, network: 'Bluefit', name: 'Bluefit - Rua Augusta', district: 'Consolação', logo: 'logo-bluefit.png', capacity: 140, occupancy: 0.75 },
        { id: 12, network: 'Evoque Academia', name: 'Evoque Academia - Av. Norte Sul', district: 'Cambui', logo: 'logo-evoque.png', capacity: 95, occupancy: 0.95 },
        { id: 13, network: 'Skyfit', name: 'Skyfit - Rua dos Passaros', district: 'Zona Oeste', logo: 'logo-skyfit.png', capacity: 90, occupancy: 0.35 },
        { id: 14, network: 'Selfit', name: 'Selfit - R. Sete de Setembro', district: 'Centro Histórico', logo: 'logo-selfit.jpg', capacity: 125, occupancy: 0.80 },
        { id: 15, network: 'Viva em Forma', name: 'Viva em Forma - Av. das Nações', district: 'Embaixadas', logo: 'logo-vivaemforma.jpg', capacity: 85, occupancy: 0.62 },
        { id: 16, network: 'Bluefit', name: 'Bluefit - Av. JK', district: 'Vila Nova', logo: 'logo-bluefit.png', capacity: 160, occupancy: 0.22 },
        { id: 17, network: 'SmartFit', name: 'SmartFit - R. do Bosque', district: 'Parque', logo: 'logo-smart-fit.jpeg', capacity: 180, occupancy: 0.78 },
        { id: 18, network: 'Skyfit', name: 'Skyfit - R. da Pedreira', district: 'Bairro Novo', logo: 'logo-skyfit.png', capacity: 110, occupancy: 0.98 },
        { id: 19, network: 'Xprime', name: 'Xprime - Av. dos Bandeirantes', district: 'Indústrias', logo: 'logo-xprime.png', capacity: 100, occupancy: 0.49 },
        { id: 20, network: 'Evoque Academia', name: 'Evoque Academia - R. do Comércio', district: 'Comercial', logo: 'logo-evoque.png', capacity: 90, occupancy: 0.68 },
        { id: 21, network: 'Viva em Forma', name: 'Viva em Forma - Av. Castanheira', district: 'Residencial', logo: 'logo-vivaemforma.jpg', capacity: 80, occupancy: 0.85 },
        { id: 22, network: 'Selfit', name: 'Selfit - Rua da Paz', district: 'Liberdade', logo: 'logo-selfit.jpg', capacity: 115, occupancy: 0.50 },
        { id: 23, network: 'Bluefit', name: 'Bluefit - Av. Sete Quedas', district: 'Cascata', logo: 'logo-bluefit.png', capacity: 150, occupancy: 0.92 },
        { id: 24, network: 'SmartFit', name: 'SmartFit - Av. da Colônia', district: 'Ponta da Praia', logo: 'logo-smart-fit.jpeg', capacity: 170, occupancy: 0.15 }
    ];

    function occupancyBadge(occ) {
        if (occ >= 0.85) return { cls: 'full', label: 'Cheia' };
        if (occ >= 0.6) return { cls: 'busy', label: 'Movimentada' };
        return { cls: 'free', label: 'Vazia' };
    }

    function renderGyms(list) {
        const grid = document.getElementById('gymsGrid');
        if (!grid) return;
        grid.innerHTML = '';
        list.forEach(g => {
            const badge = occupancyBadge(g.occupancy);
            const percent = Math.round(g.occupancy * 100);
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="logo">${g.logo ? `<img src="imagens/${g.logo}" alt="${g.network}">` : ''}</div>
                <div class="meta">
                    <div class="title">${g.name}</div>
                    <div class="subtitle">Bairro: ${g.district} · Capacidade: ${g.capacity}</div>
                </div>
                <span class="badge ${badge.cls}">${badge.label} · ${percent}%</span>
            `;
            grid.appendChild(card);
        });
    }

    function applyFilters() {
        const term = (document.getElementById('searchInput')?.value || '').toLowerCase();
        const network = document.getElementById('networkFilter')?.value || '';
        const filtered = gyms.filter(g => {
            const matchesTerm = `${g.name} ${g.district}`.toLowerCase().includes(term);
            const matchesNetwork = network ? g.network === network : true;
            return matchesTerm && matchesNetwork;
        });
        renderGyms(filtered);
    }

    const selects = document.querySelectorAll('.custom-select');

    selects.forEach(select => {
        const selected = select.querySelector('.selected');
        const optionsContainer = select.querySelector('.options');
        const hiddenInput = select.querySelector('input[type="hidden"]');

        selected.addEventListener('click', () => {
            optionsContainer.style.display = optionsContainer.style.display === 'block' ? 'none' : 'block';
        });

        optionsContainer.querySelectorAll('div').forEach(option => {
            option.addEventListener('click', () => {
            selected.textContent = option.textContent;
            hiddenInput.value = option.dataset.value;
            optionsContainer.style.display = 'none';
            });
        });

       
        document.addEventListener('click', (e) => {
            if (!select.contains(e.target)) {
            optionsContainer.style.display = 'none';
            }
        });

        select.addEventListener('change', applyFilters);
    
    })

    document.getElementById('searchBtn')?.addEventListener('click', applyFilters);
    document.getElementById('searchInput')?.addEventListener('input', applyFilters);
    document.getElementById('networkFilter')?.addEventListener('change', applyFilters);

    renderGyms(gyms);

    // ===== SISTEMA DE AUTENTICAÇÃO =====
    
   
    const token = localStorage.getItem('token');
    const navLinks = document.getElementById('navLinks');
    const loginLink = document.getElementById('loginLink');
    const signupLink = document.getElementById('signupLink');
    const profileLink = document.getElementById('profileLink');
    const logoutBtn = document.getElementById('logoutBtn');

    if (token) {
        
        if (loginLink) loginLink.style.display = 'none';
        if (signupLink) signupLink.style.display = 'none';
        if (profileLink) profileLink.style.display = 'block';
        if (logoutBtn) logoutBtn.style.display = 'block';
        
        
        fetch('http://localhost:5000/api/users/profile', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(r => r.ok ? r.json() : null)
        .then(data => {
            if (data) {
                const welcome = document.getElementById('Welcome');
                if (welcome) {
                    const now = new Date();
                    const hour = now.getHours();
                    let greeting = '';
                    
                    if (hour < 12) greeting = 'Bom dia';
                    else if (hour < 18) greeting = 'Boa tarde';
                    else greeting = 'Boa noite';
                    
                    welcome.textContent = `${greeting}, ${data.full_name}!`;
                }
            }
        }).catch(() => {
            console.log('Erro ao carregar perfil do usuário');
        });
        
      
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('token');
                location.reload();
            });
        }
    } else {
       
        if (loginLink) loginLink.style.display = 'block';
        if (signupLink) signupLink.style.display = 'block';
        if (profileLink) profileLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
        
        const welcome = document.getElementById('Welcome');
        if (welcome) welcome.textContent = '';
    }
});