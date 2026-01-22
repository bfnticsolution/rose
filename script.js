// Variables globales
let cartCount = 0;
let selectedColor = 'red';
let currentPrice = 49.99;
let quantity = 1;

// Éléments DOM
const colorOptions = document.querySelectorAll('.color-option');
const mainRose = document.getElementById('main-rose');
const rosePreview = document.getElementById('rose-preview');
const quantityInput = document.getElementById('quantity');
const decreaseBtn = document.getElementById('decrease-qty');
const increaseBtn = document.getElementById('increase-qty');
const addToCartBtn = document.getElementById('add-to-cart');
const cartCountElement = document.querySelector('.cart-count');
const orderForm = document.getElementById('order-form');
const summaryPrice = document.getElementById('summary-price');
const totalPrice = document.getElementById('total-price');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');

// Couleurs des roses
const roseColors = {
    red: { primary: '#c0392b', secondary: '#e74c3c' },
    pink: { primary: '#e84393', secondary: '#fd79a8' },
    white: { primary: '#f5f5f5', secondary: '#ffffff' },
    purple: { primary: '#8e44ad', secondary: '#9b59b6' },
    yellow: { primary: '#f1c40f', secondary: '#f39c12' }
};

// Initialisation de la rose
function initRose() {
    createRose(mainRose, selectedColor);
    createRosePreview(rosePreview, selectedColor);
}

// Créer une rose
function createRose(container, color) {
    const colors = roseColors[color];
    
    // Vider le conteneur
    container.innerHTML = '';
    
    // Créer les pétales
    for (let i = 0; i < 3; i++) {
        const petal = document.createElement('div');
        petal.className = 'petals';
        petal.style.background = `linear-gradient(to bottom, ${colors.primary}, ${colors.secondary})`;
        container.appendChild(petal);
    }
    
    // Créer la tige
    const stem = document.createElement('div');
    stem.className = 'stem';
    container.appendChild(stem);
    
    // Créer les feuilles
    for (let i = 0; i < 2; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        container.appendChild(leaf);
    }
    
    // Positionner les éléments
    const petals = container.querySelectorAll('.petals');
    const leaves = container.querySelectorAll('.leaf');
    
    // Pétales
    petals[0].style.top = '0';
    petals[0].style.left = '15px';
    petals[0].style.zIndex = '3';
    
    petals[1].style.top = '20px';
    petals[1].style.left = '0';
    petals[1].style.width = '110px';
    petals[1].style.height = '110px';
    petals[1].style.zIndex = '2';
    petals[1].style.transform = 'rotate(15deg)';
    
    petals[2].style.top = '40px';
    petals[2].style.left = '10px';
    petals[2].style.width = '100px';
    petals[2].style.height = '100px';
    petals[2].style.zIndex = '1';
    petals[2].style.transform = 'rotate(30deg)';
    
    // Feuilles
    leaves[0].style.bottom = '80px';
    leaves[0].style.left = '50px';
    
    leaves[1].style.bottom = '120px';
    leaves[1].style.left = '90px';
    leaves[1].style.transform = 'rotate(-45deg)';
}

// Créer un aperçu de rose
function createRosePreview(container, color) {
    const colors = roseColors[color];
    
    // Vider le conteneur
    container.innerHTML = '';
    
    // Créer une rose simplifiée
    const previewRose = document.createElement('div');
    previewRose.className = 'preview-rose';
    previewRose.style.width = '200px';
    previewRose.style.height = '200px';
    previewRose.style.position = 'relative';
    
    // Pétales
    for (let i = 0; i < 3; i++) {
        const petal = document.createElement('div');
        petal.style.position = 'absolute';
        petal.style.width = `${120 - i * 20}px`;
        petal.style.height = `${120 - i * 20}px`;
        petal.style.borderRadius = '50%';
        petal.style.background = `linear-gradient(to bottom, ${colors.primary}, ${colors.secondary})`;
        petal.style.transformOrigin = 'bottom center';
        
        if (i === 0) {
            petal.style.top = '0';
            petal.style.left = '40px';
            petal.style.zIndex = '3';
        } else if (i === 1) {
            petal.style.top = '20px';
            petal.style.left = '30px';
            petal.style.zIndex = '2';
            petal.style.transform = 'rotate(15deg)';
        } else {
            petal.style.top = '40px';
            petal.style.left = '35px';
            petal.style.zIndex = '1';
            petal.style.transform = 'rotate(30deg)';
        }
        
        previewRose.appendChild(petal);
    }
    
    container.appendChild(previewRose);
}

// Changer la couleur de la rose
function changeRoseColor(color) {
    selectedColor = color;
    createRose(mainRose, color);
    createRosePreview(rosePreview, color);
    
    // Mettre à jour l'option active
    colorOptions.forEach(option => {
        if (option.dataset.color === color) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
}

// Mettre à jour le prix
function updatePrice() {
    const price = (currentPrice * quantity).toFixed(2);
    summaryPrice.textContent = `${price}€`;
    totalPrice.textContent = `${price}€`;
}

// Afficher une notification
function showNotification(message, type = 'success') {
    notificationText.textContent = message;
    
    // Changer la couleur selon le type
    if (type === 'success') {
        notification.style.backgroundColor = '#27ae60';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#e74c3c';
    }
    
    notification.classList.add('show');
    
    // Masquer après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Gestionnaire d'événements pour les options de couleur
colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        changeRoseColor(option.dataset.color);
    });
});

// Gestionnaire d'événements pour la quantité
decreaseBtn.addEventListener('click', () => {
    if (quantity > 1) {
        quantity--;
        quantityInput.value = quantity;
        updatePrice();
    }
});

increaseBtn.addEventListener('click', () => {
    if (quantity < 10) {
        quantity++;
        quantityInput.value = quantity;
        updatePrice();
    }
});

quantityInput.addEventListener('change', () => {
    quantity = parseInt(quantityInput.value) || 1;
    
    if (quantity < 1) quantity = 1;
    if (quantity > 10) quantity = 10;
    
    quantityInput.value = quantity;
    updatePrice();
});

// Gestionnaire d'événements pour l'ajout au panier
addToCartBtn.addEventListener('click', () => {
    cartCount += quantity;
    cartCountElement.textContent = cartCount;
    
    // Animation du panier
    cartCountElement.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 300);
    
    showNotification(`${quantity} rose(s) ${selectedColor} ajoutée(s) au panier !`);
});

// Gestionnaire d'événements pour le formulaire de commande
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Récupérer les valeurs du formulaire
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const message = document.getElementById('message').value;
    const deliveryDate = document.getElementById('delivery-date').value;
    
    // Validation simple
    if (!name || !email || !address || !deliveryDate) {
        showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }
    
    // Simuler l'envoi de la commande
    showNotification(`Commande confirmée ! Votre rose sera livrée le ${deliveryDate}.`);
    
    // Réinitialiser le formulaire
    orderForm.reset();
    quantity = 1;
    quantityInput.value = quantity;
    updatePrice();
    
    // Réinitialiser le panier
    cartCount = 0;
    cartCountElement.textContent = cartCount;
});

// Initialisation de la date de livraison (minimum 2 jours à partir d'aujourd'hui)
const deliveryDateInput = document.getElementById('delivery-date');
const today = new Date();
const minDate = new Date(today);
minDate.setDate(today.getDate() + 2);

// Formater la date au format YYYY-MM-DD
const minDateString = minDate.toISOString().split('T')[0];
deliveryDateInput.min = minDateString;

// Définir une date par défaut (3 jours à partir d'aujourd'hui)
const defaultDate = new Date(today);
defaultDate.setDate(today.getDate() + 3);
const defaultDateString = defaultDate.toISOString().split('T')[0];
deliveryDateInput.value = defaultDateString;

// Smooth scroll pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    initRose();
    updatePrice();
    
    // Animation d'entrée pour les sections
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
    
    // Observer toutes les sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});