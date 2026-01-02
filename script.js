document.addEventListener('DOMContentLoaded', () => {
    // --- VARIABLES ---
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    const halelToggle = document.getElementById('halelToggle');
    const halelIcon = halelToggle.querySelector('i');
    const halelText = halelToggle.querySelector('span');

    // Menu Mobile Variables
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    const reservationForm = document.getElementById('reservationForm');
    const confirmationModal = document.getElementById('confirmationModal');
    const closeModal = document.getElementById('closeModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const confirmationMessage = document.getElementById('confirmationMessage');
    
    const menuCategoryBtns = document.querySelectorAll('.menu-category-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    // --- INITIALISATION ---
    
    // Vérifier préférences locales
    if (localStorage.getItem('theme') === 'night') {
        document.body.classList.add('night-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
    
    if (localStorage.getItem('halel') === 'true') {
        toggleHallelMode(true);
    }

    // Date min pour réservation (Aujourd'hui)
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('date');
    if(dateInput) {
        dateInput.min = today;
        dateInput.value = today;
    }

    // --- EVENT LISTENERS ---

    // Toggle Menu Mobile
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            // Change l'icône du burger
            const icon = mobileMenuBtn.querySelector('i');
            if(mainNav.classList.contains('active')){
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // Fermer le menu mobile lors d'un clic sur un lien
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            if(icon) icon.classList.replace('fa-times', 'fa-bars');
        });
    });

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('night-mode');
        const isNight = document.body.classList.contains('night-mode');
        
        if (isNight) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'night');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'day');
        }
    });
    
    // Halel Toggle
    halelToggle.addEventListener('click', () => {
        const isActive = halelToggle.classList.contains('active');
        toggleHallelMode(!isActive);
    });

    // Sélection de table
    let selectedTable = '';
    const tableOptions = document.querySelectorAll('.table-option');
    const tableInput = document.getElementById('selectedTable');

    tableOptions.forEach(option => {
        option.addEventListener('click', () => {
            tableOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedTable = option.dataset.table;
            if(tableInput) tableInput.value = selectedTable;
        });
    });

    // Sélectionner par défaut
    if (tableOptions.length > 0) tableOptions[0].click();

    // Soumission Formulaire
    if(reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!selectedTable) {
                alert('Veuillez sélectionner un emplacement de table');
                return;
            }
            
            // Récupération des données
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                guests: document.getElementById('guests').value,
                notes: document.getElementById('notes').value
            };
            
            // Formatage date
            const dateObj = new Date(formData.date);
            const formattedDate = dateObj.toLocaleDateString('fr-FR', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
            });

            // Nom de la table
            const tableNames = {
                'window': 'Table Vue sur jardin',
                'center': 'Table Salle centrale',
                'private': 'Salon privé',
                'terrace': 'Terrasse couverte',
                'garden': 'Jardin d\'hiver'
            };
            const tableName = tableNames[selectedTable] || 'Table standard';
            
            // Message HTML
            confirmationMessage.innerHTML = `
                <div style="text-align: left; line-height: 1.6;">
                    <p>Merci <strong>${formData.name}</strong>, votre table est réservée.</p>
                    <div style="background: rgba(21, 164, 21, 0.1); padding: 15px; border-radius: 8px; margin: 15px 0;">
                        <p><strong>📅 Date:</strong> ${formattedDate}</p>
                        <p><strong>⏰ Heure:</strong> ${formData.time}</p>
                        <p><strong>👥 Pers:</strong> ${formData.guests}</p>
                        <p><strong>🪑 Zone:</strong> ${tableName}</p>
                    </div>
                    <p style="font-size: 0.9rem;">Confirmation envoyée à : ${formData.email}</p>
                </div>
            `;
            
            confirmationModal.style.display = 'flex';
            reservationForm.reset();
            document.getElementById('date').value = today;
            if (tableOptions.length > 0) tableOptions[0].click();
        });
    }

    // Modal Control
    const closeModalFunc = () => { confirmationModal.style.display = 'none'; };
    if(closeModal) closeModal.addEventListener('click', closeModalFunc);
    if(modalCloseBtn) modalCloseBtn.addEventListener('click', closeModalFunc);
    window.addEventListener('click', (e) => {
        if (e.target === confirmationModal) closeModalFunc();
    });

    // Filtre Menu
    menuCategoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            menuCategoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterMenu(btn.dataset.category);
        });
    });

    // Smooth Scroll
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement){
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animations au défilement (Intersection Observer)
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animElements = document.querySelectorAll('.menu-card, .table-option');
    animElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // --- FONCTIONS UTILITAIRES ---

    function toggleHallelMode(enable) {
        if (enable) {
            halelToggle.classList.add('active');
            halelText.textContent = 'Halel Activé';
            
            // Masquer alcool
            document.querySelectorAll('.menu-card[data-category="alcohol"]').forEach(card => {
                card.style.display = 'none';
            });
            
            // Si on est sur l'onglet alcool, revenir à "tous"
            const activeBtn = document.querySelector('.menu-category-btn.active');
            if (activeBtn && activeBtn.dataset.category === 'alcohol') {
                const allBtn = document.querySelector('.menu-category-btn[data-category="all"]');
                if(allBtn) allBtn.click();
            }
            localStorage.setItem('halel', 'true');
        } else {
            halelToggle.classList.remove('active');
            halelText.textContent = 'Halel';
            // Afficher tout (selon le filtre en cours)
            const activeCategory = document.querySelector('.menu-category-btn.active').dataset.category;
            filterMenu(activeCategory);
            localStorage.setItem('halel', 'false');
        }
    }

    function filterMenu(category) {
        const isHalel = localStorage.getItem('halel') === 'true';
        
        menuCards.forEach(card => {
            const cardCat = card.dataset.category;
            let shouldShow = false;

            if (category === 'all') {
                shouldShow = true;
            } else if (cardCat === category) {
                shouldShow = true;
            }

            // Override Halel : si mode Halel ON et item est alcool, on cache toujours
            if (isHalel && cardCat === 'alcohol') {
                shouldShow = false;
            }

            card.style.display = shouldShow ? 'block' : 'none';
            
            // Petit reset d'animation pour l'effet visuel
            if(shouldShow) {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            }
        });
    }
});