// ============================================
// INITIALISATION DE LA CARTE LEAFLET
// ============================================

function initMap() {
    // Vérifie si l'élément map existe sur la page
    if (document.getElementById('map')) {
        // Initialise la carte centrée sur la France
        const map = L.map('map').setView([46.603354, 1.888334], 6);
        
        // Ajoute les tuiles OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        // Ajoute des marqueurs pour les destinations
        const destinations = [
            {
                name: "Montagnes des Alpes",
                coords: [45.188529, 6.726873],
                type: "hiking",
                iconColor: "green"
            },
            {
                name: "Côte Vermeille",
                coords: [42.526634, 3.125584],
                type: "water",
                iconColor: "blue"
            },
            {
                name: "Vallée des Châteaux",
                coords: [47.412300, 0.984149],
                type: "landmark",
                iconColor: "purple"
            },
            {
                name: "Parc Naturel",
                coords: [44.500000, 3.500000],
                type: "camera",
                iconColor: "orange"
            }
        ];
        
        // Crée des icônes personnalisées
        const iconColors = {
            green: '#2ecc71',
            blue: '#3498db',
            purple: '#9b59b6',
            orange: '#e67e22',
            red: '#e74c3c'
        };
        
        // Ajoute chaque marqueur à la carte
        destinations.forEach(destination => {
            const icon = L.divIcon({
                html: `<i class="fas fa-map-marker-alt" style="color: ${iconColors[destination.iconColor]}; font-size: 30px;"></i>`,
                iconSize: [30, 30],
                className: 'custom-marker'
            });
            
            const marker = L.marker(destination.coords, { icon: icon }).addTo(map);
            
            // Popup d'information
            marker.bindPopup(`
                <div class="map-popup">
                    <h3>${destination.name}</h3>
                    <p>Découvrez nos activités dans cette région</p>
                    <a href="destinations.html" class="btn-circuit">Voir détails</a>
                </div>
            `);
        });
        
        console.log("Carte Leaflet initialisée avec succès");
    }
}

// ============================================
// GESTION DU MENU MOBILE
// ============================================

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Ferme le menu quand on clique sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
}

// ============================================
// SWIPER (CAROUSEL)
// ============================================

function initSwiper() {
    // Testimonials Swiper
    if (document.querySelector('.testimonialSwiper')) {
        const testimonialSwiper = new Swiper('.testimonialSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }
    
    // Activities Swiper
    if (document.querySelector('.activitiesSwiper')) {
        const activitiesSwiper = new Swiper('.activitiesSwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
                1280: {
                    slidesPerView: 4,
                }
            }
        });
    }
}

// ============================================
// FILTRES DES CIRCUITS ET ACTIVITÉS
// ============================================

function initFilters() {
    // Filtres des circuits
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Active le bouton
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Filtre les éléments
            document.querySelectorAll('.circuit-full-card, .activity-detail-card').forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ============================================
// FAQ ACCORDÉON
// ============================================

function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            // Ferme les autres FAQ
            document.querySelectorAll('.faq-answer').forEach(otherAnswer => {
                if (otherAnswer !== answer && otherAnswer.style.maxHeight) {
                    otherAnswer.style.maxHeight = null;
                    otherAnswer.previousElementSibling.querySelector('i').className = 'fas fa-chevron-down';
                }
            });
            
            // Ouvre/ferme la FAQ courante
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                icon.className = 'fas fa-chevron-down';
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.className = 'fas fa-chevron-up';
            }
        });
    });
}

// ============================================
// BOUTON RETOUR EN HAUT
// ============================================

function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.style.opacity = '1';
                backToTop.style.visibility = 'visible';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.visibility = 'hidden';
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ============================================
// FORMULAIRE DE CONTACT
// ============================================

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupère les données du formulaire
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simulation d'envoi
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Merci pour votre message ! Nous vous répondrons dans les 24h.');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// ============================================
// INITIALISATION AU CHARGEMENT DE LA PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log("Site VoyageAventure chargé");
    
    // Initialise tous les composants
    initMap();
    initMobileMenu();
    initSwiper();
    initFilters();
    initFAQ();
    initBackToTop();
    initContactForm();
    initNavbarScroll();
    
    // Animation d'apparition des cartes
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe les éléments à animer
    document.querySelectorAll('.destination-card, .circuit-card, .activity-card').forEach(card => {
        observer.observe(card);
    });
});

// ============================================
// SIMULATION DE PANIER (pour les activités)
// ============================================

let cart = [];

function addToCart(activityId) {
    const activities = {
        'randonnee': {
            name: 'Randonnée Guidée',
            price: 45,
            duration: '4h'
        },
        'kayak': {
            name: 'Kayak de Mer',
            price: 35,
            duration: '3h'
        }
    };
    
    if (activities[activityId]) {
        cart.push(activities[activityId]);
        updateCartCount();
        alert(`${activities[activityId].name} ajouté au panier !`);
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cart.length;
        cartCount.style.display = cart.length > 0 ? 'flex' : 'none';
    }
}