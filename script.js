// ========== ÉTAT VÉRIFICATION CONNEXION ==========
let pendingVerifyUserId = null;
let pendingVerifyEmail = null;
let pendingVerifyPassword = null;

// ========== DONNÉES ==========

// Infos vendeurs par catégorie
const vendorsInfo = {
    patisseries: { contact: "contact@patisserie.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 7h-20h" },
    parfumssenteurs: { contact: "info@parfums.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Sam: 10h-19h" },
    bijoux: { contact: "shop@bijoux.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Sam: 11h-20h" },
    electromenagers: { contact: "support@emenager.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 8h-22h" },
    lecturesLivres: { contact: "books@livres.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 9h-21h" },
    vetementsMode: { contact: "fashion@mode.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 10h-20h" },
    beauteCosmetiques: { contact: "beauty@beaute.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 9h-21h" },
    maisonDecoration: { contact: "home@maison.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Sam: 10h-19h" },
    sportsLoisirs: { contact: "sports@loisirs.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 8h-20h" },
    electronique: { contact: "tech@electronique.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 10h-19h" },
    jouetsEnfants: { contact: "kids@jouets.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 9h-20h" },
    services: { contact: "service@services.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Ven: 8h-18h" },
    jardinExterieur: { contact: "garden@jardin.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 7h-19h" },
    coiffure: { contact: "hair@coiffure.cm", phone: "+237 XXX XXX XXX", horaires: "Lun-Dim: 9h-19h" },
};

// Catégories — enrichies avec infos vendeur
const boutiqueParCategorie = {
    patisseries:       Array.from({ length: 8 }, (_, i) => ({ nom: `Boulangerie ${i+1}`, description: `Spécialiste en pâtisseries artisanales`, vendeur: "Boulangerie Locale", ...vendorsInfo.patisseries })),
    parfumssenteurs:   Array.from({ length: 8 }, (_, i) => ({ nom: `Parfumerie ${i+1}`, description: `Parfums et senteurs premium`, vendeur: "Maison des Senteurs", ...vendorsInfo.parfumssenteurs })),
    bijoux:            Array.from({ length: 8 }, (_, i) => ({ nom: `Joaillerie ${i+1}`, description: `Bijoux d'exception et joaillerie fine`, vendeur: "Bijouterie Élégance", ...vendorsInfo.bijoux })),
    electromenagers:   Array.from({ length: 8 }, (_, i) => ({ nom: `Électroshop ${i+1}`, description: `Électroménagers de qualité`, vendeur: "Électro Service", ...vendorsInfo.electromenagers })),
    lecturesLivres:    Array.from({ length: 8 }, (_, i) => ({ nom: `Librairie ${i+1}`, description: `Lectures et livres variés`, vendeur: "Maison des Livres", ...vendorsInfo.lecturesLivres })),
    vetementsMode:     Array.from({ length: 8 }, (_, i) => ({ nom: `Boutique Mode ${i+1}`, description: `Vêtements et mode tendance`, vendeur: "Atelier Mode", ...vendorsInfo.vetementsMode })),
    beauteCosmetiques: Array.from({ length: 8 }, (_, i) => ({ nom: `Institut Beauté ${i+1}`, description: `Beauté et cosmétiques naturels`, vendeur: "Beauté & Bien-être", ...vendorsInfo.beauteCosmetiques })),
    maisonDecoration:  Array.from({ length: 8 }, (_, i) => ({ nom: `Maison Déco ${i+1}`, description: `Maison et décoration d'intérieur`, vendeur: "Décor Intérieur", ...vendorsInfo.maisonDecoration })),
    sportsLoisirs:     Array.from({ length: 8 }, (_, i) => ({ nom: `Sports Center ${i+1}`, description: `Sports et loisirs pour tous`, vendeur: "Sport & Aventure", ...vendorsInfo.sportsLoisirs })),
    electronique:      Array.from({ length: 8 }, (_, i) => ({ nom: `TechShop ${i+1}`, description: `Électronique et technologies`, vendeur: "Tech Store", ...vendorsInfo.electronique })),
    jouetsEnfants:     Array.from({ length: 8 }, (_, i) => ({ nom: `Jouets Joy ${i+1}`, description: `Jouets et jeux éducatifs`, vendeur: "Monde des Enfants", ...vendorsInfo.jouetsEnfants })),
    services:          Array.from({ length: 8 }, (_, i) => ({ nom: `Service Pro ${i+1}`, description: `Services professionnels`, vendeur: "Pro Services", ...vendorsInfo.services })),
    jardinExterieur:   Array.from({ length: 8 }, (_, i) => ({ nom: `Jardin Vert ${i+1}`, description: `Jardin et aménagement extérieur`, vendeur: "Espace Vert", ...vendorsInfo.jardinExterieur })),
    coiffure:          Array.from({ length: 8 }, (_, i) => ({ nom: `Salon Coiffure ${i+1}`, description: `Coiffure et soins capillaires`, vendeur: "Salon Hair'Art", ...vendorsInfo.coiffure })),
};

const categoryLabels = {
    patisseries:       "Pâtisseries",
    parfumssenteurs:   "Parfums & Senteurs",
    bijoux:            "Bijoux",
    electromenagers:   "Électroménagers",
    lecturesLivres:    "Lectures & Livres",
    vetementsMode:     "Vêtements & Mode",
    beauteCosmetiques: "Beauté & Cosmétiques",
    maisonDecoration:  "Maison & Décoration",
    sportsLoisirs:     "Sports & Loisirs",
    electronique:      "Électronique",
    jouetsEnfants:     "Jouets & Enfants",
    services:          "Services",
    jardinExterieur:   "Jardin & Extérieur",
    coiffure:          "Coiffure & Cheveux",
};

const categoryColors = {
    patisseries:       "bg-soft-sage",
    parfumssenteurs:   "bg-pale-taupe",
    bijoux:            "bg-warm-sand",
    electromenagers:   "bg-ivory",
    lecturesLivres:    "bg-soft-sage",
    vetementsMode:     "bg-pale-taupe",
    beauteCosmetiques: "bg-rose-dust",
    maisonDecoration:  "bg-warm-sand",
    sportsLoisirs:     "bg-ivory",
    electronique:      "bg-soft-sage",
    jouetsEnfants:     "bg-pale-taupe",
    services:          "bg-rose-dust",
    jardinExterieur:   "bg-warm-sand",
    coiffure:          "bg-soft-sage",
};

// Couleurs accent pour les paniers boutique
const categoryAccentColors = {
    patisseries:       { bg: "#eeeeee", accent: "#5a8a5a", light: "#fdf8f0" },
    parfumssenteurs:   { bg: "#fdf8f0", accent: "#8a6a5a", light: "#fdf8f0" },
    bijoux:            { bg: "#fdf8f0", accent: "#c9a84c", light: "#fdf3d8" },
    electromenagers:   { bg: "#f0f4f8", accent: "#4a7a9b", light: "#e8f0f8" },
    lecturesLivres:    { bg: "#f5f0f7", accent: "#7a5a8a", light: "#f0e8f5" },
    vetementsMode:     { bg: "#fdf0f5", accent: "#b05a7a", light: "#fde8f0" },
    beauteCosmetiques: { bg: "#fdf0f0", accent: "#c06060", light: "#fde8e8" },
    maisonDecoration:  { bg: "#f7f5f0", accent: "#8a7a5a", light: "#f5f0e0" },
    sportsLoisirs:     { bg: "#f0f7f0", accent: "#4a8a4a", light: "#e0f5e0" },
    electronique:      { bg: "#f0f4f8", accent: "#3a5a8a", light: "#e0ecf8" },
    jouetsEnfants:     { bg: "#fff8f0", accent: "#d4884a", light: "#fdeee0" },
    services:          { bg: "#f5f0f7", accent: "#6a5a8a", light: "#ece0f5" },
    jardinExterieur:   { bg: "#f0f7f2", accent: "#4a8a6a", light: "#e0f5e8" },
    coiffure:          { bg: "#fdf5f0", accent: "#b07a5a", light: "#fdeee0" },
};

const categoryIcons = {
    patisseries:       "🍰",
    parfumssenteurs:   "🌸",
    bijoux:            "💍",
    electromenagers:   "🔌",
    lecturesLivres:    "📚",
    vetementsMode:     "👕",
    beauteCosmetiques: "💄",
    maisonDecoration:  "🏠",
    sportsLoisirs:     "⚽",
    electronique:      "📱",
    jouetsEnfants:     "🧸",
    services:          "🔧",
    jardinExterieur:   "🌿",
    coiffure:          "💇",
};

const categoryImages = {
    patisseries:       "/images/image1.jpeg",
    parfumssenteurs:   "/images/image2.jpeg",
    bijoux:            "/images/image3.jpeg",
    electromenagers:   "/images/image4.jpeg",
    lecturesLivres:    "/images/image5.jpeg",
    vetementsMode:     "/images/image6.jpeg",
    beauteCosmetiques: "/images/image7.jpeg",
    maisonDecoration:  "/images/image8.jpeg",
    sportsLoisirs:     "/images/image9.jpeg",
    electronique:      "/images/image10.jpeg",
    jouetsEnfants:     "/images/image11.jpeg",
    services:          "/images/image12.jpeg",
    jardinExterieur:   "/images/image13.jpeg",
    coiffure:          "/images/image14.jpeg",
};

// Produits
const produitsParCategorie = {
    patisseries: [
        { id: 1, nom: "Produit",  image: "🥐", brand: "Boulangerie" },
        { id: 2, nom: "Produit",  image: "🍫", brand: "Chocolaterie" },
        { id: 3, nom: "Produit",  image: "🍓", brand: "Pâtisserie" },
        { id: 4, nom: "Produit",  image: "🎨", brand: "Confiserie" },
        { id: 5, nom: "Produit",  image: "🍰", brand: "Pâtisserie" },
        { id: 6, nom: "Produit",  image: "🌰", brand: "Boulangerie" },
    ],
    parfumssenteurs: [
        { id: 13, nom: "Produit", image: "💎", brand: "Parfums" },
        { id: 14, nom: "Produit", image: "🌸", brand: "Senteurs" },
        { id: 15, nom: "Produit", image: "🪴", brand: "Maison" },
        { id: 16, nom: "Produit", image: "🕯️", brand: "Ambiance" },
        { id: 17, nom: "Produit", image: "💐", brand: "Fleurs" },
        { id: 18, nom: "Produit", image: "🌺", brand: "Essences" },
    ],
    bijoux: [
        { id: 19, nom: "Produit", image: "💍", brand: "Joaillerie" },
        { id: 20, nom: "Produit", image: "✨", brand: "Orfévrerie" },
        { id: 21, nom: "Produit", image: "🎀", brand: "Bijoux" },
        { id: 22, nom: "Produit", image: "💫", brand: "Accessoires" },
        { id: 23, nom: "Produit", image: "⌚", brand: "Horlogerie" },
        { id: 24, nom: "Produit", image: "🌟", brand: "Créateurs" },
    ],
    electromenagers: [
        { id: 25, nom: "Produit", image: "⚡", brand: "Cuisine" },
        { id: 26, nom: "Produit", image: "⚡", brand: "Ménager" },
        { id: 27, nom: "Produit", image: "⚡", brand: "Petit déj" },
        { id: 28, nom: "Produit", image: "⚡", brand: "Préparation" },
        { id: 29, nom: "Produit", image: "⚡", brand: "Café" },
        { id: 30, nom: "Produit", image: "⚡", brand: "Blender" },
    ],
    lecturesLivres: [
        { id: 31, nom: "Produit", image: "📖", brand: "Littérature" },
        { id: 32, nom: "Produit", image: "📚", brand: "Technique" },
        { id: 33, nom: "Produit", image: "✍️", brand: "Poésie" },
        { id: 34, nom: "Produit", image: "📕", brand: "Biographie" },
        { id: 35, nom: "Produit", image: "🚀", brand: "Fiction" },
        { id: 36, nom: "Produit", image: "📰", brand: "Revues" },
    ],
    vetementsMode: [
        { id: 37, nom: "Produit", image: "👕", brand: "Basiques" },
        { id: 38, nom: "Produit", image: "👗", brand: "Prêt-à-porter" },
        { id: 39, nom: "Produit", image: "👔", brand: "Formel" },
        { id: 40, nom: "Produit", image: "🧥", brand: "Créateurs" },
        { id: 41, nom: "Produit", image: "👜", brand: "Cuir" },
        { id: 42, nom: "Produit", image: "👟", brand: "Sport" },
    ],
    beauteCosmetiques: [
        { id: 43, nom: "Produit", image: "💧", brand: "Soin visage" },
        { id: 44, nom: "Produit", image: "👁️", brand: "Maquillage" },
        { id: 45, nom: "Produit", image: "💋", brand: "Lèvres" },
        { id: 46, nom: "Produit", image: "🎨", brand: "Teint" },
        { id: 47, nom: "Produit", image: "🚿", brand: "Bain" },
        { id: 48, nom: "Produit", image: "✨", brand: "Sérums" },
    ],
    maisonDecoration: [
        { id: 49, nom: "Produit", image: "🛋️", brand: "Mobilier" },
        { id: 50, nom: "Produit", image: "🪑", brand: "Salon" },
        { id: 51, nom: "Produit", image: "🖼️", brand: "Art" },
        { id: 52, nom: "Produit", image: "💡", brand: "Luminaires" },
        { id: 53, nom: "Produit", image: "🏠", brand: "Tapis" },
        { id: 54, nom: "Produit", image: "🪴", brand: "Coussins" },
    ],
    sportsLoisirs: [
        { id: 55, nom: "Produit",  image: "⚽", brand: "Ballons" },
        { id: 56, nom: "Produit",  image: "🎾", brand: "Tennis" },
        { id: 57, nom: "Produit",  image: "🚴", brand: "Cyclisme" },
        { id: 58, nom: "Produit",  image: "🧘", brand: "Bien-être" },
        { id: 59, nom: "Produit",  image: "💪", brand: "Musculation" },
        { id: 60, nom: "Produit",  image: "🏃", brand: "Fitness" },
    ],
    electronique: [
        { id: 61, nom: "Produit", image: "📱", brand: "Mobiles" },
        { id: 62, nom: "Produit", image: "💻", brand: "Tablettes" },
        { id: 63, nom: "Produit", image: "🎧", brand: "Audio" },
        { id: 64, nom: "Produit", image: "⌚", brand: "Horloges" },
        { id: 65, nom: "Produit", image: "🖥️", brand: "Écrans" },
        { id: 66, nom: "Produit", image: "🔌", brand: "Accessoires" },
    ],
    jouetsEnfants: [
        { id: 67, nom: "Produit", image: "🧩", brand: "Éducatif" },
        { id: 68, nom: "Produit", image: "🤖", brand: "Interactifs" },
        { id: 69, nom: "Produit", image: "🧸", brand: "Peluches" },
        { id: 70, nom: "Produit", image: "🎲", brand: "Société" },
        { id: 71, nom: "Produit", image: "🏎️", brand: "Véhicules" },
        { id: 72, nom: "Produit", image: "🏗️", brand: "Construction" },
    ],
    services: [
        { id: 73, nom: "Produit", image: "🔧", brand: "Technique" },
        { id: 74, nom: "Produit", image: "🛠️", brand: "Entretien" },
        { id: 75, nom: "Produit", image: "⚡", brand: "Électricité" },
        { id: 76, nom: "Produit", image: "🚿", brand: "Plomberie" },
        { id: 77, nom: "Produit", image: "📞", brand: "Support" },
        { id: 78, nom: "Produit", image: "💼", brand: "Conseil" },
    ],
    jardinExterieur: [
        { id: 79, nom: "Produit",  image: "🌹", brand: "Fleurs" },
        { id: 80, nom: "Produit",  image: "🌻", brand: "Plantes" },
        { id: 81, nom: "Produit",  image: "🌿", brand: "Outils" },
        { id: 82, nom: "Produit",  image: "🌾", brand: "Équipement" },
        { id: 83, nom: "Produit",  image: "🪴", brand: "Pots" },
        { id: 84, nom: "Produit",  image: "🌱", brand: "Soin" },
    ],
    coiffure: [
        { id: 85, nom: "Produit",  image: "💇", brand: "Perruques" },
        { id: 86, nom: "Produit",  image: "🎨", brand: "Méches" },
        { id: 87, nom: "Produit",  image: "✂️", brand: "Coupe" },
        { id: 88, nom: "Produit",  image: "🧴", brand: "Produits" },
        { id: 89, nom: "Produit",  image: "🔥", brand: "Lissage" },
        { id: 90, nom: "Produit",  image: "🌟", brand: "Coloration" },
    ],
};

// ========== ÉTAT ==========
let cart = [];
let shopCart = {};
let currentCategoryKey = null;
let currentShopIndex = null;
let notifications = [];

function addNotification(msg) {
    notifications.push({ text: msg, date: new Date() });
    const notifDiv = document.getElementById('clientNotificationsBox');
    if (notifDiv) {
        notifDiv.innerHTML = notifications.slice(-5).reverse().map(n => 
            `<div style="padding:8px 0; border-bottom:1px solid var(--border-soft); font-size:12px;">🔔 ${n.text}</div>`
        ).join('');
    }
}

// ========== DOM ==========
const body             = document.body;
const categoriesGrid   = document.getElementById('categoriesGrid');
const featuredGrid     = document.getElementById('featuredGrid');
const shopsView        = document.getElementById('shopsView');
const shopDetailView   = document.getElementById('shopDetailView');
const heroSection      = document.getElementById('hero');
const categoriesSection = document.getElementById('categories');
const featuredSection  = document.getElementById('featured');
const cartOverlay      = document.getElementById('cartOverlay');
const cartDrawer       = document.getElementById('cartDrawer');
const cartBtn          = document.getElementById('cartBtn');
const closeCartBtn     = document.getElementById('closeCartBtn');
const btnCartBack      = document.getElementById('btnCartBack');
const cartItemsList    = document.getElementById('cartItemsList');
const cartCount        = document.getElementById('cartCount');
const cartDrawerCount  = document.getElementById('cartDrawerCount');
const cartSubtotal     = document.getElementById('cartSubtotal');
const cartTotal        = document.getElementById('cartTotal');
const shopCartBtn      = document.getElementById('shopCartBtn');
const shopCartCount    = document.getElementById('shopCartCount');
const profileBtn       = document.getElementById('profileBtn');
const profileModal     = document.getElementById('profileModal');
const closeProfileBtn  = document.getElementById('closeProfileBtn');
const profileForm      = document.getElementById('profileForm');
const lightModeBtn     = document.getElementById('lightModeBtn');
const darkModeBtn      = document.getElementById('darkModeBtn');
const searchBtn        = document.getElementById('searchBtn');
const searchBar        = document.getElementById('searchBar');
const closeSearchBtn   = document.getElementById('closeSearchBtn');

let currentLang = 'fr';

const translations = {
    fr: {
        welcome: "Bienvenue sur OOH MARCHÉ",
        tagline: "Votre marché à porter d'un clic — des produits d'exception, sélectionnés avec soin.",
        explore: "Découvrir la sélection",
        categories: "Nos Catégories",
        categoriesSub: "Parcourez nos univers thématiques conjurés pour sublimer votre quotidien.",
        viewAll: "Tout voir",
        featured: "Sélection du Moment",
        featuredTagline: "L'excellence au bout des doigts",
        cart: "Votre Panier",
        emptyCart: "Votre panier est vide.",
        subtotal: "Sous-total",
        shipping: "Expédition",
        shippingFree: "OFFERTE",
        total: "Total",
        pay: "Payer",
        back: "Retour",
        subscribe: "Rejoindre le Cercle",
        subscribeText: "Inscrivez-vous pour recevoir nos invitations aux ventes privées et découvrir en avant-première nos nouvelles collaborations artisanales.",
        contact: "Assistance",
        contactText: "Une question ? Notre équipe est à votre disposition pour vous accompagner.",
        phone: "Ligne Directe",
        phoneText: "Pour toute demande urgente ou conseil personnalisé immédiat.",
        vendorInfo: "Informations du commerçant",
        vendorHours: "Horaires:",
        addToCart: "Ajouter au panier",
        buy: "Acheter",
        addProduct: "Ajouter un produit",
        addProductTitle: "(Gérant)",
        payment: "Choisissez un moyen de paiement :",
        phoneLabel: "Numéro de téléphone",
        pinLabel: "Code PIN / Mot de passe",
        validateOrder: "Valider la commande",
        orderSuccess: "Commande passée !",
        orderSuccessMsg: "Votre commande a été confirmée.",
        productAdded: "Produit ajouté !",
        paymentSuccess: "Paiement réussi !",
        fillFields: "Veuillez remplir tous les champs.",
        choosePayment: "Veuillez choisir un moyen de paiement.",
        emptyCartError: "Le panier est vide !",
        register: "Inscription",
        registerText: "Rejoignez notre cercle exclusif pour des offres privilégiées.",
        namePlaceholder: "Nom complet",
        emailPlaceholder: "Adresse e-mail",
        registerBtn: "S'inscrire",
        loginBtn: "Se connecter",
        logoutBtn: "Déconnexion",
        purchasedItems: "Articles achetés",
        pendingOrders: "Commandes en cours",
        noPurchases: "Aucun achat pour le moment.",
        noPending: "Aucune commande en attente.",
        newsletter: "Merci pour votre abonnement !"
    },
    en: {
        welcome: "Welcome to OOH MARCHÉ",
        tagline: "Your market at your fingertips — exceptional products, carefully selected.",
        explore: "Explore Selection",
        categories: "Our Categories",
        categoriesSub: "Browse our thematic universes designed to enhance your everyday life.",
        viewAll: "View All",
        featured: "Featured Selection",
        featuredTagline: "Excellence at your fingertips",
        cart: "Your Cart",
        emptyCart: "Your cart is empty.",
        subtotal: "Subtotal",
        shipping: "Shipping",
        shippingFree: "FREE",
        total: "Total",
        pay: "Pay",
        back: "Back",
        subscribe: "Join the Circle",
        subscribeText: "Subscribe to receive invitations to private sales and discover our new artisanal collaborations first.",
        contact: "Support",
        contactText: "Have a question? Our team is here to help.",
        phone: "Hotline",
        phoneText: "For urgent requests or immediate personalized advice.",
        vendorInfo: "Merchant Information",
        vendorHours: "Hours:",
        addToCart: "Add to cart",
        buy: "Buy",
        addProduct: "Add a product",
        addProductTitle: "(Manager)",
        payment: "Choose a payment method:",
        phoneLabel: "Phone number",
        pinLabel: "PIN / Password",
        validateOrder: "Validate Order",
        orderSuccess: "Order placed!",
        orderSuccessMsg: "Your order has been confirmed.",
        productAdded: "Product added!",
        paymentSuccess: "Payment successful!",
        fillFields: "Please fill all fields.",
        choosePayment: "Please choose a payment method.",
        emptyCartError: "The cart is empty!",
        register: "Register",
        registerText: "Join our exclusive circle for privileged offers.",
        namePlaceholder: "Full name",
        emailPlaceholder: "Email address",
        registerBtn: "Register",
        newsletter: "Thank you for subscribing!"
    }
};

function updateTexts() {
    const t = translations[currentLang];
    const heroH2 = document.querySelector('.hero-content h2');
    if (heroH2) heroH2.textContent = t.welcome;
    const heroP = document.querySelector('.hero-content p');
    if (heroP) heroP.textContent = t.tagline;
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) exploreBtn.textContent = t.explore;
    const sectionH2 = document.querySelector('.section-title h2');
    if (sectionH2) sectionH2.textContent = t.categories;
    const sectionP = document.querySelector('.section-title p');
    if (sectionP) sectionP.textContent = t.categoriesSub;
    const viewAll = document.querySelector('.view-all-link');
    if (viewAll) viewAll.textContent = t.viewAll;
    const featuredH2 = document.querySelector('.featured-header h2');
    if (featuredH2) featuredH2.textContent = t.featured;
    const featuredTagline = document.querySelector('.featured-header .tagline');
    if (featuredTagline) featuredTagline.textContent = t.featuredTagline;
    const newsletterH2 = document.querySelector('.newsletter-content h2');
    if (newsletterH2) newsletterH2.textContent = t.subscribe;
    const newsletterP = document.querySelector('.newsletter-content p');
    if (newsletterP) newsletterP.textContent = t.subscribeText;
    const contactH4s = document.querySelectorAll('.contact-card h4');
    const contactPs = document.querySelectorAll('.contact-card p');
    if (contactH4s[0]) contactH4s[0].textContent = t.contact;
    if (contactPs[0]) contactPs[0].textContent = t.contactText;
    if (contactH4s[1]) contactH4s[1].textContent = t.phone;
    if (contactPs[1]) contactPs[1].textContent = t.phoneText;
    const shopVendorInfo = document.querySelector('#shopVendorInfo h4');
    if (shopVendorInfo) shopVendorInfo.textContent = t.vendorInfo;
    const profileBoxH2 = document.querySelector('.profile-modal-box h2');
    if (profileBoxH2) profileBoxH2.textContent = t.register;
    const profileFormSub = document.querySelector('.profile-form .sub');
    if (profileFormSub) profileFormSub.textContent = t.registerText;
    const profileInput = document.querySelector('.profile-form input[placeholder]');
    if (profileInput) profileInput.placeholder = t.namePlaceholder;
    const profileEmail = document.querySelector('.profile-form input[type="email"]');
    if (profileEmail) profileEmail.placeholder = t.emailPlaceholder;
    const profileSubmit = document.querySelector('.profile-form button[type="submit"]');
    if (profileSubmit) profileSubmit.textContent = t.registerBtn;
}

// ========== INIT ==========
try {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM chargé, categoriesGrid:', categoriesGrid);
        renderCategories();
        renderFeaturedProducts();
        setupEventListeners();
        updateCartUI();
        updateTexts();
        checkSession();
    });
} catch (e) {
    console.error('Erreur init:', e);
}

function setupCollectionCardListeners() {
    document.querySelectorAll('.collection-card').forEach(card => {
        card.addEventListener('click', () => showShops(card.dataset.category));
    });
}

// ========== RENDU CATÉGORIES ==========
function renderCategories() {
    console.log('renderCategories called, categoriesGrid:', categoriesGrid);
    console.log('categoryLabels:', Object.keys(categoryLabels));
    if (!categoriesGrid) {
        console.error('categoriesGrid not found!');
        return;
    }
    categoriesGrid.innerHTML = Object.keys(categoryLabels).map(key => {
        const bgImage = categoryImages[key] || "";
        return `
        <div class="collection-card" data-category="${key}">
            <div class="collection-img-wrapper">
                <img src="${bgImage}" alt="${categoryLabels[key]}" style="width:100%; height:100%; object-fit:cover; border-radius:8px 8px 0 0; display:block;" onerror="this.parentNode.parentNode.style.opacity='0.5'">
                <span style="position:absolute; font-size:32px; bottom:8px; right:12px; z-index:2;">${categoryIcons[key] || "📦"}</span>
            </div>
            <div class="collection-info">
                <h3>${categoryLabels[key]}</h3>
                <p>Découvrir</p>
            </div>
        </div>
    `;
    }).join('');
}

// ========== RENDU PRODUITS VEDETTES ==========
function renderFeaturedProducts() {
    if (!featuredGrid) return;
    const allProducts = Object.values(produitsParCategorie).reduce((a, b) => a.concat(b), []).slice(0, 6);
    featuredGrid.innerHTML = allProducts.map(p => createProductCard(p)).join('');
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-img-wrapper">
                <span style="font-size: 56px; display: flex; align-items: center; justify-content: center; height: 100%; width: 100%;">${product.image}</span>
            </div>
            <div class="product-info">
                <div class="brand-group">
                    <h4>Produit</h4>
                    <p class="brand">${product.brand}</p>
                </div>
                <div class="product-actions" style="display:flex; gap:8px; margin-top:12px;">
                    <button onclick="handleAddToCart(${product.id}, event); showConfirm(true, '✅ Ajouté', 'Produit ajouté au panier avec succès');" style="flex:1; padding:8px; font-size:12px; border:1px solid var(--border-soft); border-radius:6px; background:var(--card-bg); cursor:pointer;">🛒 Panier</button>
                    <button onclick="handleAddToCart(${product.id}, event); toggleCart(); showConfirm(true, '💳 Acheter', 'Complétez votre commande dans le panier');" style="flex:1; padding:8px; font-size:12px; border:none; border-radius:6px; background:var(--accent-slate); color:white; cursor:pointer;">💳 Acheter</button>
                </div>
            </div>
        </div>
    `;
}

function createShopProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-img-wrapper">
                <span style="font-size: 56px; display: flex; align-items: center; justify-content: center; height: 100%; width: 100%;">${product.image}</span>
            </div>
            <div class="product-info">
                <div class="brand-group">
                    <h4>Produit</h4>
                    <p class="brand">${product.brand}</p>
                </div>
                <div class="product-actions" style="display:flex; gap:8px; margin-top:8px;">
                    <button onclick="handleAddToShopCart(${product.id}, event)" style="flex:1; padding:6px; font-size:12px; border:1px solid var(--border-soft); border-radius:6px; background:var(--card-bg); cursor:pointer;">🛒 Panier</button>
                    <button onclick="handleAddToShopCart(${product.id}, event); showShopPaymentSection()" style="flex:1; padding:6px; font-size:12px; border:none; border-radius:6px; background:var(--accent-slate); color:white; cursor:pointer;">💳 Acheter</button>
                </div>
            </div>
        </div>
    `;
}

window.showShopPaymentSection = function() {
    const paymentSection = document.getElementById('shopPaymentSection');
    const shopCartOverlay = document.getElementById('shopCartOverlay');
    const shopCartDrawer = document.getElementById('shopCartDrawer');
    if (paymentSection) {
        paymentSection.style.display = 'block';
        paymentSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (shopCartOverlay && shopCartDrawer) {
        shopCartOverlay.classList.add('active');
        shopCartDrawer.classList.add('active');
    }
    const colors = categoryAccentColors[currentCategoryKey] || { accent: '#8a7a5a' };
    const cartHeader = document.querySelector('.shop-cart-header');
    if (cartHeader) cartHeader.style.background = colors.accent;
    updateShopCartUI();
};

window.hideShopPaymentSection = function() {
    const paymentSection = document.getElementById('shopPaymentSection');
    if (paymentSection) {
        paymentSection.style.display = 'none';
    }
};

window.handleAddToCart = function(productId, event) {
    if (event) event.stopPropagation();
    const product = Object.values(produitsParCategorie).flat().find(p => p.id === productId);
    if (product) addToCart(product);
};

window.handleAddToShopCart = function(productId, event) {
    if (event) event.stopPropagation();
    const product = Object.values(produitsParCategorie).flat().find(p => p.id === productId);
    if (product) addToShopCart(product);
};

function getShopCartKey() {
    return `${currentCategoryKey}_${currentShopIndex}`;
}

function addToShopCart(product) {
    const shopKey = getShopCartKey();
    if (!shopCart[shopKey]) shopCart[shopKey] = [];
    const shopItems = shopCart[shopKey];
    const existing = shopItems.find(item => item.id === product.id);
    if (existing) existing.quantity += 1;
    else shopItems.push({ ...product, quantity: 1, shopKey: shopKey });
    updateShopCartUI();
}

// ========== VUES BOUTIQUES ==========
function showShops(categoryKey) {
    console.log('showShops called for:', categoryKey);
    currentCategoryKey = categoryKey;
    const shops = boutiqueParCategorie[categoryKey] || [];
    console.log('Shops found:', shops.length);
    
    // Afficher la liste des 8 boutiques
    var shopsGrid = document.getElementById('shopsGrid');
    if (shopsGrid) {
        shopsGrid.innerHTML = shops.map((shop, i) => `
            <div class="shop-card">
                <h4>${shop.nom}</h4>
                <p>${shop.description}</p>
                <span class="btn-shop-view">Boutique ${i + 1} <i class="ti ti-arrow-right"></i></span>
            </div>
        `).join('');
    }
    
    heroSection.classList.add('hidden');
    categoriesSection.classList.add('hidden');
    if (featuredSection) {
        featuredSection.style.display = 'none';
        featuredSection.classList.add('hidden');
    }
    updateBodyBg(categoryColors[categoryKey] || 'bg-ivory');
    if (shopsView) shopsView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.showShopDetail = function(categoryKey, shopIndex) {
    currentCategoryKey = categoryKey;
    currentShopIndex = shopIndex;
    var boutiques = boutiqueParCategorie[categoryKey] || [];
    var shop = boutiques[shopIndex];
    if (!shop) return;
    
    var shopTitle = document.getElementById('shopTitle');
    if (shopTitle) shopTitle.textContent = shop.nom;
    var shopDescription = document.getElementById('shopDescription');
    if (shopDescription) shopDescription.textContent = shop.description || '';
    var vendorContact = document.getElementById('vendorContact');
    if (vendorContact) vendorContact.textContent = shop.contact || '';
    var vendorPhone = document.getElementById('vendorPhone');
    if (vendorPhone) vendorPhone.textContent = shop.phone ? `Tél: ${shop.phone}` : '';
    var vendorHours = document.getElementById('vendorHours');
    if (vendorHours) vendorHours.textContent = `Horaires: ${shop.horaires || ''}`;
    
    var products = produitsParCategorie[categoryKey] || [];
    var shopProductsGrid = document.getElementById('shopProductsGrid');
    if (shopProductsGrid) shopProductsGrid.innerHTML = products.map(p => createShopProductCard(p)).join('');
    
    var role = localStorage.getItem('role');
    var gerantPanel = document.getElementById('gerantPanel');
    if (gerantPanel) gerantPanel.style.display = role === 'gerant' ? 'block' : 'none';
    
    shopsView.classList.add('hidden');
    if (shopDetailView) shopDetailView.classList.remove('hidden');
    if (featuredSection) featuredSection.classList.add('hidden');
    if (document.querySelector('.newsletter')) document.querySelector('.newsletter').classList.add('hidden');
    if (document.querySelector('.contact')) document.querySelector('.contact').classList.add('hidden');
    updateBodyBg(categoryColors[currentCategoryKey] || 'bg-ivory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateShopCartUI();
    chargerExpedition();
};

function showMainSection(sectionId) {
    if (shopsView) shopsView.classList.add('hidden');
    var shopFeaturedSection = document.getElementById('shopFeatured');
    if (shopFeaturedSection) shopFeaturedSection.classList.add('hidden');
    heroSection.classList.remove('hidden');
    categoriesSection.classList.remove('hidden');
    featuredSection.classList.remove('hidden');
    var newsletter = document.querySelector('.newsletter');
    var contact = document.querySelector('.contact');
    if (newsletter) newsletter.classList.remove('hidden');
    if (contact) contact.classList.remove('hidden');
    
    if (sectionId === 'categories') {
        heroSection.classList.add('hidden');
    }
    
    if (sectionId === 'shopsView') {
        shopsView.classList.remove('hidden');
        heroSection.classList.add('hidden');
        categoriesSection.classList.add('hidden');
    }
    
    var target = document.getElementById(sectionId);
    if (target) {
        if (sectionId === 'shopsView') {
            // Déjà visible, pas besoin de scrollIntoView
        } else {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
    updateBodyBg(sectionId === 'categories' ? 'bg-ivory' : 'bg-slate');
}

function updateBodyBg(colorClass) {
    const bgClasses = ['bg-slate','bg-ivory','bg-soft-sage','bg-pale-taupe','bg-rose-dust','bg-warm-sand'];
    body.classList.remove(...bgClasses);
    body.classList.add(colorClass);
}

function clearAuthStorage() {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
    localStorage.removeItem('nomBoutique');
    localStorage.removeItem('categorieGerant');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
}

function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    }[char]));
}

function showAuthForm() {
    const authForm = document.getElementById('authForm');
    const accountSpaceContent = document.getElementById('accountSpaceContent');
    const formLogin = document.getElementById('formLogin');
    const formClient = document.getElementById('formClient');
    const formGerant = document.getElementById('formGerant');

    if (authForm) authForm.style.display = 'block';
    if (accountSpaceContent) accountSpaceContent.style.display = 'none';
    if (formLogin) formLogin.style.display = 'block';
    if (formClient) formClient.style.display = 'none';
    if (formGerant) formGerant.style.display = 'none';

    const tabLogin = document.getElementById('tabLogin');
    const tabClient = document.getElementById('tabClient');
    const tabGerant = document.getElementById('tabGerant');
    if (tabLogin) tabLogin.style.background = 'var(--accent-slate)';
    if (tabClient) tabClient.style.background = 'var(--card-bg)';
    if (tabGerant) tabGerant.style.background = 'var(--card-bg)';
}

function showClientView(user) {
    const adminView = document.getElementById('adminView');
    const gerantView = document.getElementById('gerantView');
    const clientView = document.getElementById('clientView');
    if (adminView) adminView.style.display = 'none';
    if (gerantView) gerantView.style.display = 'none';
    if (!clientView) return;

    profileModal.classList.remove('open');
    clientView.style.display = 'block';
    clientView.classList.remove('hidden');

    const titleEl = document.getElementById('clientViewTitle');
    const welcomeEl = document.getElementById('clientWelcome');
    if (titleEl) titleEl.textContent = `Bonjour ${escapeHtml(user.nom || 'Client')} !`;
    if (welcomeEl) welcomeEl.textContent = `Connecté en tant que ${escapeHtml(user.email || '')}`;

    const profilContent = document.getElementById('clientProfilContent');
    if (profilContent) {
        profilContent.innerHTML = `
            <div style="display:grid;gap:10px;">
                <div style="background:var(--bg-section-alt);border-radius:10px;padding:12px;">
                    <strong style="display:block;font-size:13px;margin-bottom:4px;">Nom</strong>
                    <span style="font-size:13px;">${escapeHtml(user.nom || '')}</span>
                </div>
                <div style="background:var(--bg-section-alt);border-radius:10px;padding:12px;">
                    <strong style="display:block;font-size:13px;margin-bottom:4px;">Email</strong>
                    <span style="font-size:13px;">${escapeHtml(user.email || '')}</span>
                </div>
            </div>`;
    }

    chargerCommandesClient(user);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function chargerCommandesClient(user) {
    const listCommandes = document.getElementById('clientCommandesList');
    const listAchats = document.getElementById('clientPurchasedItems');
    try {
        const res = await fetch(`http://localhost:3000/api/commandes/user/${user.id}`);
        const commandes = await res.json();
        if (!commandes.length) {
            if (listCommandes) listCommandes.textContent = 'Aucune commande pour le moment.';
            if (listAchats) listAchats.textContent = 'Aucun achat pour le moment.';
            return;
        }
        const html = commandes.map(c => `
            <div style="padding:10px 0;border-bottom:1px solid var(--border-soft);">
                <strong>${escapeHtml(c.shop_nom || 'Boutique')}</strong> — ${(c.total || 0).toLocaleString('fr-FR')} FCFA
                <br><span style="font-size:12px;opacity:.7;">${c.methode_paiement?.toUpperCase()} · ${c.statut} · ${new Date(c.created_at).toLocaleDateString('fr-FR')}</span>
            </div>`).join('');
        if (listCommandes) listCommandes.innerHTML = html;
        if (listAchats) listAchats.innerHTML = html;
    } catch (e) {
        if (listCommandes) listCommandes.textContent = 'Erreur de chargement.';
    }
}

async function getSessionFromServer() {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
        const res = await fetch('http://localhost:3000/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Session invalide');
        const data = await res.json();
        return data.user || null;
    } catch (e) {
        clearAuthStorage();
        return null;
    }
}

// ========== PANIER ==========
function toggleCart() {
    cartOverlay.classList.toggle('active');
    cartDrawer.classList.toggle('active');
}

function toggleShopCart() {
    const shopCartOverlay = document.getElementById('shopCartOverlay');
    const shopCartDrawer = document.getElementById('shopCartDrawer');
    if (shopCartOverlay && shopCartDrawer) {
        shopCartOverlay.classList.add('active');
        shopCartDrawer.classList.add('active');
    }
}

function closeShopCart() {
    const shopCartOverlay = document.getElementById('shopCartOverlay');
    const shopCartDrawer = document.getElementById('shopCartDrawer');
    if (shopCartOverlay && shopCartDrawer) {
        shopCartOverlay.classList.remove('active');
        shopCartDrawer.classList.remove('active');
    }
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

function updateCartUI() {
    const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
    cartCount.textContent = totalItems;
    if (cartDrawerCount) cartDrawerCount.textContent = `${totalItems} ARTICLE${totalItems !== 1 ? 'S' : ''}`;
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div style="text-align:center;opacity:.3;padding-top:80px;">
                <i class="ti ti-shopping-bag" style="font-size:56px;display:block;margin-bottom:20px;"></i>
                <p>Votre panier est vide.</p>
            </div>`;
        if (cartSubtotal) cartSubtotal.textContent = "0,00€";
        if (cartTotal) cartTotal.textContent = "0,00€";
        return;
    }
    if (cartItemsList) {
        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img">${item.image}</div>
                <div class="cart-item-info">
                    <h4>Produit</h4>
                    <p>${item.brand} • QTE: ${item.quantity}</p>
                </div>
                <div class="cart-item-price">
                    <button class="btn-remove" onclick="removeFromCart(${item.id})"><i class="ti ti-trash"></i></button>
                </div>
            </div>
        `).join('');
    }
    if (cartSubtotal) cartSubtotal.textContent = "0,00€";
    if (cartTotal) cartTotal.textContent = "0,00€";
}

function updateShopCartUI() {
    const shopKey = getShopCartKey();
    const shopItems = shopCart[shopKey] || [];
    const totalItems = shopItems.reduce((s, i) => s + i.quantity, 0);
    const totalPrix = shopItems.reduce((s, i) => s + (i.prix || 0) * i.quantity, 0);
    shopCartCount.textContent = totalItems;

    const shopCartItemsList = document.getElementById('shopCartItemsList');
    const shopCartDrawerCount = document.getElementById('shopCartDrawerCount');
    const totalEl = document.getElementById('shopCartTotal');
    const colors = categoryAccentColors[currentCategoryKey] || { accent: '#8a7a5a' };

    if (shopCartDrawerCount) shopCartDrawerCount.textContent = `${totalItems} ARTICLE${totalItems !== 1 ? 'S' : ''}`;
    if (totalEl) totalEl.textContent = `${totalPrix.toLocaleString('fr-FR')} FCFA`;
    // Afficher résumé livraison dans le panier
    const expSummary = document.getElementById('shopExpeditionSummary');
    if (expSummary && expeditionData) {
        const { tarif_standard, seuil_gratuit } = expeditionData;
        const livraison = seuil_gratuit > 0 && totalPrix >= seuil_gratuit ? 0 : tarif_standard;
        expSummary.innerHTML = livraison === 0
            ? `<span style="color:#4a8a4a;font-size:12px;"><i class="ti ti-gift"></i> Livraison offerte !</span>`
            : `<span style="font-size:12px;opacity:.7;">+ ${livraison.toLocaleString('fr-FR')} FCFA livraison</span>`;
    }

    if (!shopCartItemsList) return;

    if (shopItems.length === 0) {
        shopCartItemsList.innerHTML = `
            <div style="text-align:center;padding:48px 20px;opacity:.4;">
                <i class="ti ti-basket" style="font-size:52px;display:block;margin-bottom:12px;"></i>
                <p style="font-size:14px;">Votre panier est vide</p>
            </div>`;
        return;
    }
    shopCartItemsList.innerHTML = shopItems.map(item => `
        <div class="shop-cart-item">
            <div class="shop-cart-item-img" style="background:${colors.light || '#f5f0e8'};">${item.image}</div>
            <div class="shop-cart-item-info">
                <h4>${item.nom || 'Produit'}</h4>
                <p class="brand">${item.brand}</p>
                <div class="qty-controls">
                    <button onclick="changeShopQty(${item.id}, -1)" style="background:${colors.accent};color:white;border:none;width:24px;height:24px;border-radius:50%;cursor:pointer;font-size:14px;">−</button>
                    <span style="margin:0 8px;font-weight:600;">${item.quantity}</span>
                    <button onclick="changeShopQty(${item.id}, 1)" style="background:${colors.accent};color:white;border:none;width:24px;height:24px;border-radius:50%;cursor:pointer;font-size:14px;">+</button>
                </div>
            </div>
            <button class="shop-cart-remove" onclick="removeFromShopCart(${item.id})" title="Supprimer">
                <i class="ti ti-x"></i>
            </button>
        </div>
    `).join('');
}

window.changeShopQty = function(productId, delta) {
    const shopKey = getShopCartKey();
    if (!shopCart[shopKey]) return;
    const item = shopCart[shopKey].find(i => i.id === productId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) shopCart[shopKey] = shopCart[shopKey].filter(i => i.id !== productId);
    updateShopCartUI();
};

window.switchCartTab = function(tab) {
    document.getElementById('viewPanier').style.display = tab === 'panier' ? 'flex' : 'none';
    document.getElementById('viewHistorique').style.display = tab === 'historique' ? 'block' : 'none';
    document.getElementById('tabPanier').classList.toggle('active', tab === 'panier');
    document.getElementById('tabHistorique').classList.toggle('active', tab === 'historique');
    if (tab === 'historique') chargerHistoriqueBoutique();
};

async function chargerHistoriqueBoutique() {
    const userId = localStorage.getItem('userId');
    const liste = document.getElementById('shopHistoriqueList');
    if (!liste) return;
    if (!userId) {
        liste.innerHTML = '<p style="text-align:center;opacity:.5;padding:20px;font-size:13px;">Connectez-vous pour voir votre historique.</p>';
        return;
    }
    try {
        const res = await fetch(`http://localhost:3000/api/commandes/user/${userId}`);
        const commandes = await res.json();
        const shopKey = getShopCartKey();
        const commandesBoutique = commandes.filter(c => c.shop_key === shopKey);
        if (commandesBoutique.length === 0) {
            liste.innerHTML = '<p style="text-align:center;opacity:.5;padding:20px;font-size:13px;">Aucune commande dans cette boutique.</p>';
            return;
        }
        const colors = categoryAccentColors[currentCategoryKey] || { accent: '#8a7a5a', light: '#f5f0e8' };
        liste.innerHTML = commandesBoutique.map(c => `
            <div style="background:${colors.light};border-radius:12px;padding:14px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                    <span style="font-weight:600;font-size:13px;">Commande #${c.id}</span>
                    <span style="font-size:11px;opacity:.7;">${new Date(c.created_at).toLocaleDateString('fr-FR')}</span>
                </div>
                <p style="font-size:12px;opacity:.8;margin-bottom:4px;">${c.methode_paiement ? c.methode_paiement.toUpperCase() : ''}</p>
                <p style="font-size:13px;font-weight:600;color:${colors.accent};">${(c.total||0).toLocaleString('fr-FR')} FCFA</p>
                <span style="font-size:11px;padding:3px 8px;border-radius:20px;background:${colors.accent};color:white;">${c.statut}</span>
            </div>
        `).join('');
    } catch (e) {
        liste.innerHTML = '<p style="text-align:center;opacity:.5;padding:20px;font-size:13px;">Erreur de chargement.</p>';
    }
}

window.removeFromShopCart = function(productId) {
    const shopKey = getShopCartKey();
    if (shopCart[shopKey]) {
        shopCart[shopKey] = shopCart[shopKey].filter(item => item.id !== productId);
        updateShopCartUI();
    }
};

// ========== EXPÉDITION ==========

let expeditionData = { tarif_standard: 1000, tarif_express: 2500, seuil_gratuit: 0, delai: '2-3 jours ouvrés' };

async function chargerExpedition() {
    const shopKey = getShopCartKey();
    try {
        const res = await fetch(`http://localhost:3000/api/expedition/${shopKey}`);
        expeditionData = await res.json();
    } catch (e) { /* garder les valeurs par défaut */ }
    afficherExpedition();
}

function afficherExpedition() {
    const el = document.getElementById('shopExpeditionOptions');
    if (!el) return;
    const colors = categoryAccentColors[currentCategoryKey] || { accent: '#8a7a5a', light: '#f5f0e8' };
    const { tarif_standard, tarif_express, seuil_gratuit, delai } = expeditionData;
    el.innerHTML = `
        <div class="exp-option" style="border-color:${colors.accent}20;">
            <div class="exp-option-icon" style="background:${colors.light};color:${colors.accent};">
                <i class="ti ti-package"></i>
            </div>
            <div class="exp-option-info">
                <span class="exp-label">Standard</span>
                <span class="exp-detail">${delai || '2-3 jours ouvrés'}</span>
            </div>
            <span class="exp-price" style="color:${colors.accent};">${tarif_standard > 0 ? tarif_standard.toLocaleString('fr-FR') + ' FCFA' : 'Gratuit'}</span>
        </div>
        <div class="exp-option" style="border-color:${colors.accent}20;">
            <div class="exp-option-icon" style="background:${colors.light};color:${colors.accent};">
                <i class="ti ti-rocket"></i>
            </div>
            <div class="exp-option-info">
                <span class="exp-label">Express</span>
                <span class="exp-detail">24h · livraison prioritaire</span>
            </div>
            <span class="exp-price" style="color:${colors.accent};">${tarif_express > 0 ? tarif_express.toLocaleString('fr-FR') + ' FCFA' : 'Gratuit'}</span>
        </div>
        ${seuil_gratuit > 0 ? `
        <div class="exp-gratuit" style="background:${colors.light};border-color:${colors.accent}30;">
            <i class="ti ti-gift" style="color:${colors.accent};"></i>
            <span>Livraison offerte dès <strong>${seuil_gratuit.toLocaleString('fr-FR')} FCFA</strong> d'achat</span>
        </div>` : ''}
    `;
}

// ========== ÉCOUTEURS ==========
function setupEventListeners() {
    let mainSelectedPaymentMethod = null;
    let selectedPaymentMethod = null;
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            const id = link.getAttribute('href').substring(1);
            if (id.startsWith('http')) return;
            e.preventDefault();
            showMainSection(id);
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    document.getElementById('exploreBtn').addEventListener('click', () => {
        showMainSection('categories');
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const cl = [...document.querySelectorAll('.nav-link')].find(l => l.getAttribute('href') === '#categories');
        if (cl) cl.classList.add('active');
    });
    
    // Clic sur les cartes catégories (event delegation)
    document.getElementById('categoriesGrid').addEventListener('click', e => {
        var card = e.target.closest('.collection-card');
        if (!card) return;
        var categoryKey = card.dataset.category;
        console.log('Category card clicked:', categoryKey);
        showShops(categoryKey);
        showMainSection('shopsView');
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        var catLink = [...document.querySelectorAll('.nav-link')].find(l => l.getAttribute('href') === '#categories');
        if (catLink) catLink.classList.add('active');
    });
    
    // Clic sur les boutiques (dans shopsView)
    document.addEventListener('click', function(e) {
        var shopCard = e.target.closest('.shop-card');
        if (!shopCard || !shopsView || shopsView.classList.contains('hidden')) return;
        var allShopCards = Array.from(document.querySelectorAll('.shop-card'));
        var index = allShopCards.indexOf(shopCard);
        if (index >= 0) {
            showShopDetail(currentCategoryKey, index);
        }
    });
    
    // Bouton retour catégories
    var backToCategories = document.getElementById('backToCategories');
    if (backToCategories) {
        backToCategories.addEventListener('click', () => {
            showMainSection('hero');
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            var heroLink = [...document.querySelectorAll('.nav-link')].find(l => l.getAttribute('href') === '#hero');
            if (heroLink) heroLink.classList.add('active');
        });
    }

    // Panier principal
    if (cartBtn) cartBtn.addEventListener('click', toggleCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (btnCartBack) btnCartBack.addEventListener('click', () => {
        toggleCart();
        var mpForm = document.getElementById('mainPaymentForm');
        if (mpForm) mpForm.style.display = 'none';
        var mpPhone = document.getElementById('mainPaymentPhone');
        if (mpPhone) mpPhone.value = '';
        var mpPin = document.getElementById('mainPaymentPin');
        if (mpPin) mpPin.value = '';
        var mpCardNum = document.getElementById('mainPaymentCardNumber');
        if (mpCardNum) mpCardNum.value = '';
        var mpCardPass = document.getElementById('mainPaymentCardPassword');
        if (mpCardPass) mpCardPass.value = '';
        mainSelectedPaymentMethod = null;
        document.querySelectorAll('.main-payment-method-btn').forEach(b => b.classList.remove('selected'));
    });
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);
    
    // ========== CLASSE PANIER BOUTIQUE ==========
    class ShopCart {
        constructor(shopKey) {
            this.shopKey = shopKey;
            this.items = shopCart[shopKey] || [];
        }

        add(product) {
            const existing = this.items.find(item => item.id === product.id);
            if (existing) existing.quantity += 1;
            else this.items.push({ ...product, quantity: 1, shopKey: this.shopKey });
            shopCart[this.shopKey] = this.items;
            updateShopCartUI();
        }

        remove(productId) {
            this.items = this.items.filter(item => item.id !== productId);
            shopCart[this.shopKey] = this.items;
            updateShopCartUI();
        }

        updateQty(productId, delta) {
            const item = this.items.find(i => i.id === productId);
            if (!item) return;
            item.quantity += delta;
            if (item.quantity <= 0) this.remove(productId);
            else shopCart[this.shopKey] = this.items;
            updateShopCartUI();
        }

        getTotal() {
            return this.items.reduce((s, i) => s + (i.prix || 0) * i.quantity, 0);
        }

        getCount() {
            return this.items.reduce((s, i) => s + i.quantity, 0);
        }

        clear() {
            this.items = [];
            shopCart[this.shopKey] = [];
            updateShopCartUI();
        }
    }

    // ========== ÉVÉNEMENTS MOYENS DE PAIEMENT PRINCIPAL ==========
    document.querySelectorAll('.main-payment-method-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.main-payment-method-btn').forEach(b => {
                b.style.opacity = b === btn ? '1' : '0';
                b.style.display = b === btn ? 'flex' : 'none';
            });
            mainSelectedPaymentMethod = btn.dataset.method;
            document.getElementById('mainPaymentForm').style.display = 'block';
            const isCard = mainSelectedPaymentMethod === 'visa';
            document.getElementById('mainMobileFields').style.display = isCard ? 'none' : 'block';
            document.getElementById('mainCardFields').style.display = isCard ? 'block' : 'none';
        });
    });
    
    // Validation paiement panier principal — BRANCHÉ SUR LE BACKEND
    document.getElementById('validateMainPaymentBtn').addEventListener('click', async () => {
        const isCard = mainSelectedPaymentMethod === 'visa';
        const phone = document.getElementById('mainPaymentPhone').value;
        const pin = document.getElementById('mainPaymentPin').value;
        const cardNum = document.getElementById('mainPaymentCardNumber').value;
        const cardPass = document.getElementById('mainPaymentCardPassword').value;
        if (!mainSelectedPaymentMethod) {
            showConfirm(false, "Erreur", "Veuillez choisir un moyen de paiement.");
            return;
        }
        if (!isCard && (!phone || !pin)) {
            showConfirm(false, "Erreur", "Veuillez remplir tous les champs.");
            return;
        }
        if (isCard && (!cardNum || !cardPass)) {
            showConfirm(false, "Erreur", "Entrez votre numéro de compte.");
            return;
        }
        
        const methodNames = { mtn: "MTN Mobile Money", orange: "Orange Money", visa: "Visa/Mastercard" };

        try {
            await fetch('http://localhost:3000/api/commandes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: localStorage.getItem('userId') || 'anonyme',
                    articles: cart,
                    methodePaiement: mainSelectedPaymentMethod,
                    total: cart.reduce((s, i) => s + (i.prix || 0) * i.quantity, 0)
                })
            });
        } catch (err) {
            console.error('Erreur commande:', err);
        }

        showConfirm(true, "Paiement réussi !", `${methodNames[mainSelectedPaymentMethod]}: Commande confirmée\nTotal articles: ${cart.reduce((s, i) => s + i.quantity, 0)}`);
        
cart = [];
         document.getElementById('mainPaymentForm').style.display = 'none';
         document.getElementById('mainPaymentPhone').value = '';
         document.getElementById('mainPaymentPin').value = '';
         document.getElementById('mainPaymentCardNumber').value = '';
         document.getElementById('mainPaymentCardPassword').value = '';
         mainSelectedPaymentMethod = null;
         document.querySelectorAll('.main-payment-method-btn').forEach(b => {
             b.style.opacity = '1';
             b.style.display = 'flex';
             b.classList.remove('selected');
         });
     updateCartUI();
     toggleCart();
});

    // Panier boutique
    if (shopCartBtn) shopCartBtn.addEventListener('click', toggleShopCart);
    const closeShopCartBtn = document.getElementById('closeShopCartBtn');
    if (closeShopCartBtn) closeShopCartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeShopCart();
    });
    const shopCartOverlay = document.getElementById('shopCartOverlay');
    if (shopCartOverlay) shopCartOverlay.addEventListener('click', toggleShopCart);
    const shopCartBackBtn = document.getElementById('shopCartBackBtn');
    if (shopCartBackBtn) shopCartBackBtn.addEventListener('click', () => {
        const spf = document.getElementById('shopPaymentForm');
        if (spf) spf.style.display = 'none';
        const sps = document.getElementById('shopPaymentSection');
        if (sps) sps.style.display = 'none';
        const smf = document.getElementById('shopMobileFields');
        if (smf) smf.style.display = 'block';
        const scf = document.getElementById('shopCardFields');
        if (scf) scf.style.display = 'none';
        document.querySelectorAll('.shop-cart .mpay-btn').forEach(b => b.classList.remove('selected'));
        selectedPaymentMethod = null;
        const spPhone = document.getElementById('shopPaymentPhone');
        if (spPhone) spPhone.value = '';
        const spPin = document.getElementById('shopPaymentPin');
        if (spPin) spPin.value = '';
        const spCardNum = document.getElementById('shopPaymentCardNumber');
        if (spCardNum) spCardNum.value = '';
        const spCardPass = document.getElementById('shopPaymentCardPassword');
        if (spCardPass) spCardPass.value = '';
        closeShopCart();
    });
    
    document.querySelectorAll('.shop-cart .mpay-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.shop-cart .mpay-btn').forEach(b => {
                b.classList.toggle('selected', b === btn);
            });
            selectedPaymentMethod = btn.dataset.method;
            const spf = document.getElementById('shopPaymentForm');
            if (spf) spf.style.display = 'block';
            const isCard = selectedPaymentMethod === 'visa';
            const smf = document.getElementById('shopMobileFields');
            if (smf) smf.style.display = isCard ? 'none' : 'block';
            const scf = document.getElementById('shopCardFields');
            if (scf) scf.style.display = isCard ? 'block' : 'none';
            const spPhone = document.getElementById('shopPaymentPhone');
            if (spPhone) spPhone.value = '';
            const spPin = document.getElementById('shopPaymentPin');
            if (spPin) spPin.value = '';
            const spCardNum = document.getElementById('shopPaymentCardNumber');
            if (spCardNum) spCardNum.value = '';
            const spCardPass = document.getElementById('shopPaymentCardPassword');
            if (spCardPass) spCardPass.value = '';
        });
    });
    
// Validation paiement boutique — BRANCHÉ SUR LE BACKEND
document.getElementById('validateShopPaymentBtn').addEventListener('click', async () => {
    const isCard = selectedPaymentMethod === 'visa';
    const phone = document.getElementById('shopPaymentPhone').value;
    const pin = document.getElementById('shopPaymentPin').value;
    const cardNum = document.getElementById('shopPaymentCardNumber').value;
    const cardPass = document.getElementById('shopPaymentCardPassword').value;
    
    if (!selectedPaymentMethod) {
        showConfirm(false, "Erreur", "Veuillez choisir un moyen de paiement.");
        return;
    }
    if (!isCard && (!phone || !pin)) {
        showConfirm(false, "Erreur", "Veuillez remplir tous les champs.");
        return;
    }
    if (isCard && (!cardNum || !cardPass)) {
        showConfirm(false, "Erreur", "Entrez votre numéro de compte.");
        return;
    }
    
    const shopKey = getShopCartKey();
    const shopItems = shopCart[shopKey] || [];
    const shop = boutiqueParCategorie[currentCategoryKey] && boutiqueParCategorie[currentCategoryKey][currentShopIndex];
    const methodNames = { mtn: "MTN Mobile Money", orange: "Orange Money", visa: "Visa/Mastercard" };

    try {
        await fetch('http://localhost:3000/api/commandes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: localStorage.getItem('userId') || 'anonyme',
                articles: shopItems,
                methodePaiement: selectedPaymentMethod,
                total: shopItems.reduce((s, i) => s + (i.prix || 0) * i.quantity, 0)
            })
        });
    } catch (err) {
        console.error('Erreur commande:', err);
    }

    showConfirm(true, "Paiement réussi !", methodNames[selectedPaymentMethod] + ": Commande confirmée\nChez: " + (shop && shop.nom) + "\nContact: " + (shop && shop.contact));
    shopCart[shopKey] = [];
    document.getElementById('shopPaymentForm').style.display = 'none';
    document.getElementById('shopMobileFields').style.display = 'block';
    document.getElementById('shopCardFields').style.display = 'none';
    document.getElementById('shopPaymentPhone').value = '';
    document.getElementById('shopPaymentPin').value = '';
    document.getElementById('shopPaymentCardNumber').value = '';
    document.getElementById('shopPaymentCardPassword').value = '';
    selectedPaymentMethod = null;
    document.querySelectorAll('.shop-cart .mpay-btn').forEach(b => {
        b.classList.remove('selected');
    });
    const paymentSection2 = document.getElementById('shopPaymentSection');
    if (paymentSection2) paymentSection2.style.display = 'none';
    updateShopCartUI();
    toggleShopCart();
});

// Bouton retour de la boutique détaillée vers liste boutiques
var backToShops = document.getElementById('backToShops');
if (backToShops) {
    backToShops.addEventListener('click', () => {
        if (shopDetailView) shopDetailView.classList.add('hidden');
        if (shopsView) shopsView.classList.remove('hidden');
        if (document.querySelector('.newsletter')) document.querySelector('.newsletter').classList.add('hidden');
        if (document.querySelector('.contact')) document.querySelector('.contact').classList.add('hidden');
        updateBodyBg(categoryColors[currentCategoryKey] || 'bg-ivory');
    });
}

    // Thème
    function setTheme(dark) {
        if (dark) {
            body.classList.add('dark-mode');
            lightModeBtn.classList.remove('active');
            darkModeBtn.classList.add('active');
        } else {
            body.classList.remove('dark-mode');
            lightModeBtn.classList.add('active');
            darkModeBtn.classList.remove('active');
        }
    }
    lightModeBtn.addEventListener('click', () => setTheme(false));
    darkModeBtn.addEventListener('click', () => setTheme(true));

    // Barre de recherche
    searchBtn.addEventListener('click', () => {
        searchBar.classList.toggle('open');
        if (searchBar.classList.contains('open')) {
            document.getElementById('searchInput').focus();
        }
    });
    closeSearchBtn.addEventListener('click', () => searchBar.classList.remove('open'));

    // Modale espace client
    profileBtn.addEventListener('click', async () => {
        const user = await getSessionFromServer();

        if (!user) {
            showAuthForm();
            profileModal.classList.add('open');
            return;
        }

        heroSection.style.display = 'none';
        categoriesSection.style.display = 'none';
        featuredSection.style.display = 'none';

        if (user.role === 'admin') {
            showAdminView();
        } else if (user.role === 'gerant') {
            showGerantView();
        } else {
            showClientView(user);
        }
    });
    closeProfileBtn.addEventListener('click', () => {
        profileModal.classList.remove('open');
    });
    profileModal.addEventListener('click', e => {
        if (e.target === profileModal) profileModal.classList.remove('open');
    });

    const accountSpaceContent = document.getElementById('accountSpaceContent');
    if (accountSpaceContent) {
        accountSpaceContent.addEventListener('click', e => {
            const action = e.target.dataset.accountAction;
            if (action === 'logout') {
                clearAuthStorage();
                showAuthForm();
            }
            if (action === 'auth') {
                showAuthForm();
            }
        });
    }
    
    // Gestion des onglets connexion/inscription (seulement client)
    document.getElementById('tabClient').addEventListener('click', () => {
        document.getElementById('formClient').style.display = 'block';
        document.getElementById('formLogin').style.display = 'none';
        document.getElementById('formGerant').style.display = 'none';
        document.getElementById('tabLogin').style.background = 'var(--card-bg)';
        document.getElementById('tabClient').style.background = 'var(--accent-slate)';
        document.getElementById('tabGerant').style.background = 'var(--card-bg)';
    });
    document.getElementById('tabLogin').addEventListener('click', () => {
        document.getElementById('formClient').style.display = 'none';
        document.getElementById('formGerant').style.display = 'none';
        document.getElementById('formLogin').style.display = 'block';
        document.getElementById('tabLogin').style.background = 'var(--accent-slate)';
        document.getElementById('tabClient').style.background = 'var(--card-bg)';
        document.getElementById('tabGerant').style.background = 'var(--card-bg)';
    });
    document.getElementById('tabGerant').addEventListener('click', () => {
        document.getElementById('formLogin').style.display = 'none';
        document.getElementById('formClient').style.display = 'none';
        document.getElementById('formGerant').style.display = 'block';
        document.getElementById('tabLogin').style.background = 'var(--card-bg)';
        document.getElementById('tabClient').style.background = 'var(--card-bg)';
        document.getElementById('tabGerant').style.background = 'var(--accent-slate)';
    });

    // Formulaire inscription client
    document.getElementById('formClient').addEventListener('submit', async e => {
        e.preventDefault();
        const nom = document.getElementById('clientNom').value;
        const email = document.getElementById('clientEmail').value;
        const password = document.getElementById('clientPassword').value;
        
        try {
            const res = await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nom, email, password })
            });
            const data = await res.json();
            if (!res.ok) return alert(data.message);
            
            // Envoi email de bienvenue
            try {
                await fetch('http://localhost:3000/api/auth/send-welcome', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, nom })
                });
            } catch (e) {
                console.log('Erreur envoi email:', e);
            }
            
            alert('Inscription réussie ! Connectez-vous maintenant.');
            document.getElementById('tabLogin').click();
        } catch (err) {
            alert('Erreur de connexion au serveur');
        }
    });

    // Formulaire inscription gérant
    document.getElementById('formGerant').addEventListener('submit', async e => {
        e.preventDefault();
        const nom = document.getElementById('gerantNom').value;
        const email = document.getElementById('gerantEmail').value;
        const password = document.getElementById('gerantPassword').value;
        const categorie = document.getElementById('gerantCategorie').value;
        const telephone = document.getElementById('gerantTelephone').value;

        try {
            const res = await fetch('http://localhost:3000/api/auth/register-gerant', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nom, email, password, categorie_boutique: categorie, telephone })
            });
            const data = await res.json();
            if (!res.ok) return alert(data.message);

            alert('Demande envoyée ! Votre compte est en attente de validation. Vous serez notifié par email.');
            document.getElementById('tabLogin').click();
        } catch (err) {
            alert('Erreur de connexion au serveur');
        }
    });

    // Formulaire connexion
    document.getElementById('formLogin').addEventListener('submit', async e => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            const res = await fetch('http://localhost:3000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (!res.ok) return alert(data.message);

            // Première connexion sur cet appareil → demander le code reçu par email
            if (data.needsVerification) {
                pendingVerifyUserId = data.userId;
                pendingVerifyEmail = email;
                pendingVerifyPassword = password;
                profileModal.classList.remove('open');
                document.getElementById('verifyCodeInput').value = '';
                document.getElementById('verifyCodeModal').classList.add('open');
                if (!data.emailSent) {
                    alert("Le code n'a pas pu être envoyé par email. Vérifiez la configuration SMTP ou réessayez.");
                }
                return;
            }

            finaliserConnexion(data);
            document.getElementById('formLogin').reset();
        } catch (err) {
            alert('Erreur de connexion au serveur');
        }
    });

    function finaliserConnexion(data) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.user.id);
        localStorage.setItem('role', data.user.role);
        localStorage.setItem('userEmail', data.user.email);
        localStorage.setItem('nomBoutique', data.user.nom_boutique || '');
        localStorage.setItem('categorieGerant', data.user.categorie_boutique || '');
        localStorage.setItem('shopKey', data.user.shop_key || '');
        localStorage.setItem('userName', data.user.nom || '');

        profileModal.classList.remove('open');
        document.getElementById('verifyCodeModal').classList.remove('open');

        heroSection.style.display = 'none';
        categoriesSection.style.display = 'none';
        featuredSection.style.display = 'none';

        if (data.user.role === 'admin') {
            showAdminView();
            loadAdminGerants();
        } else if (data.user.role === 'gerant') {
            showGerantView();
        } else {
            showClientView(data.user);
        }
    }

    // Soumission du code de vérification
    const formVerifyCode = document.getElementById('formVerifyCode');
    if (formVerifyCode) {
        formVerifyCode.addEventListener('submit', async e => {
            e.preventDefault();
            const code = document.getElementById('verifyCodeInput').value.trim();
            try {
                const res = await fetch('http://localhost:3000/api/auth/verify-code', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: pendingVerifyUserId, code })
                });
                const data = await res.json();
                if (!res.ok) return alert(data.message);
                finaliserConnexion(data);
            } catch (err) {
                alert('Erreur de vérification');
            }
        });
    }

    const resendCodeBtn = document.getElementById('resendCodeBtn');
    if (resendCodeBtn) {
        resendCodeBtn.addEventListener('click', async () => {
            if (!pendingVerifyUserId) return;
            try {
                const res = await fetch('http://localhost:3000/api/auth/resend-code', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: pendingVerifyUserId })
                });
                const data = await res.json();
                alert(data.emailSent ? 'Un nouveau code a été envoyé.' : "Erreur lors de l'envoi du code.");
            } catch (err) { alert('Erreur serveur'); }
        });
    }

    const closeVerifyBtn = document.getElementById('closeVerifyBtn');
    if (closeVerifyBtn) {
        closeVerifyBtn.addEventListener('click', () => {
            document.getElementById('verifyCodeModal').classList.remove('open');
        });
    }

    // Affichage page admin
    window.showAdminView = function() {
        const adminView = document.getElementById('adminView');
        if (adminView) {
            heroSection.style.display = 'none';
            categoriesSection.style.display = 'none';
            featuredSection.style.display = 'none';
            adminView.style.display = 'block';
            adminView.classList.remove('hidden');
            chargerGerantsEnAttente();
            loadAdminGerants();
            loadAdminClients();
        }
    };

    // Masquer les formulaires d'authentification
function hideAuthForms() {
    profileModal.classList.remove('open');
}

// Vérifier session au chargement
async function checkSession() {
    const user = await getSessionFromServer();
    if (!user) return;

    hideAuthForms();

    if (user.role === 'admin') {
        showAdminView();
        loadAdminGerants();
    } else if (user.role === 'gerant') {
        showGerantView();
    } else if (user.role === 'client') {
        showClientView(user);
    }
}

    const logoutBtnAdmin = document.getElementById('logoutBtnAdmin');
    if (logoutBtnAdmin) {
        logoutBtnAdmin.addEventListener('click', deconnexion);
    }

    const logoutBtnGerant = document.getElementById('logoutBtnGerant');
    if (logoutBtnGerant) {
        logoutBtnGerant.addEventListener('click', deconnexion);
    }

    function deconnexion() {
        clearAuthStorage();
        
        const adminView = document.getElementById('adminView');
        if (adminView) adminView.style.display = 'none';
        const clientView = document.getElementById('clientView');
        if (clientView) clientView.style.display = 'none';
        const gerantView = document.getElementById('gerantView');
        if (gerantView) gerantView.style.display = 'none';
        
        heroSection.style.display = '';
        categoriesSection.style.display = '';
        featuredSection.style.display = '';
        profileModal.classList.remove('open');
    }

    window.deconnexion = deconnexion;

    // Retour à l'accueil
    window.backToHome = function() {
        const adminView = document.getElementById('adminView');
        if (adminView) adminView.style.display = 'none';
        const clientView = document.getElementById('clientView');
        if (clientView) clientView.style.display = 'none';
        const gerantView = document.getElementById('gerantView');
        if (gerantView) gerantView.style.display = 'none';
        
        heroSection.style.display = '';
        categoriesSection.style.display = '';
        featuredSection.style.display = '';
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const heroLink = [...document.querySelectorAll('.nav-link')].find(l => l.getAttribute('href') === '#hero');
        if (heroLink) heroLink.classList.add('active');
    };

    // Affichage changement mot de passe (placeholder)
    window.showChangementMDP = function() {
        alert('Fonctionnalité changement mot de passe à implémenter. Utilisez "Mot de passe oublié" sur la page de connexion.');
    };

    function showAdminView() {
        heroSection.style.display = 'none';
        categoriesSection.style.display = 'none';
        featuredSection.style.display = 'none';
        const adminView = document.getElementById('adminView');
        const clientView = document.getElementById('clientView');
        const gerantView = document.getElementById('gerantView');
        if (adminView) adminView.style.display = 'block';
        if (clientView) clientView.style.display = 'none';
        if (gerantView) gerantView.style.display = 'none';
    }

    function showClientView() {
        const adminView = document.getElementById('adminView');
        const clientView = document.getElementById('clientView');
        const gerantView = document.getElementById('gerantView');
        if (adminView) adminView.style.display = 'none';
        if (clientView) clientView.style.display = 'block';
        if (gerantView) gerantView.style.display = 'none';
        heroSection.style.display = '';
        categoriesSection.style.display = '';
        featuredSection.style.display = '';
        setupClientTabs();
        loadClientProfil();
        chargerHistoriqueClient();
        chargerCommandesClient();
    }

    function showGerantView() {
        heroSection.style.display = 'none';
        categoriesSection.style.display = 'none';
        featuredSection.style.display = 'none';
        const adminView = document.getElementById('adminView');
        const clientView = document.getElementById('clientView');
        const gerantView = document.getElementById('gerantView');
        if (adminView) adminView.style.display = 'none';
        if (clientView) clientView.style.display = 'none';
        if (gerantView) gerantView.style.display = 'block';
        setupGerantTabs();
        loadGerantDashboard();
    }

    // Charger les gérants en attente — avec choix de boutique à l'assignation
    window.chargerGerantsEnAttente = async function() {
        const container = document.getElementById('listeGerantsEnAttenteAdmin');
        if (!container) return;
        try {
            const res = await fetch('http://localhost:3000/api/admin/gerants-en-attente', {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
            });
            const data = await res.json();
            if (data.length === 0) {
                container.innerHTML = '<p style="color:var(--text-secondary); font-size:13px;">Aucune demande en attente.</p>';
                return;
            }
            const blocs = await Promise.all(data.map(async g => {
                const cat = g.categorie_boutique;
                const shops = boutiqueParCategorie[cat] || [];
                let prises = [];
                try {
                    const pr = await fetch(`http://localhost:3000/api/admin/boutiques-prises/${cat}`, {
                        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                    });
                    prises = await pr.json();
                } catch (e) {}
                const prisesKeys = prises.map(p => p.shop_key);
                const options = shops.map((s, i) => {
                    const key = `${cat}_${i}`;
                    const occupe = prisesKeys.includes(key);
                    return `<option value="${key}" data-nom="${escapeHtml(s.nom)}" ${occupe ? 'disabled' : ''}>${escapeHtml(s.nom)}${occupe ? ' (déjà attribuée)' : ''}</option>`;
                }).join('');
                return `
                <div style="padding:12px 0; border-bottom:1px solid var(--border-soft); font-size:13px;">
                    <strong>${escapeHtml(g.nom)}</strong> — ${escapeHtml(categoryLabels[cat] || cat)}<br>
                    <span style="color:var(--text-secondary); font-size:12px;">${escapeHtml(g.email)} · ${escapeHtml(g.telephone || '')}</span>
                    <div style="display:flex; gap:6px; margin-top:8px;">
                        <select id="boutiqueSelect_${g.id}" style="flex:1; padding:6px; border-radius:6px; border:1px solid var(--border-soft); background:var(--card-bg); color:var(--text-primary); font-size:12px;">
                            <option value="">-- Choisir une boutique --</option>
                            ${options}
                        </select>
                        <button onclick="validerGerant(${g.id})" style="padding:6px 12px; font-size:11px; background:var(--accent-slate); color:white; border:none; border-radius:6px; cursor:pointer; white-space:nowrap;">Valider</button>
                        <button onclick="refuserGerant(${g.id})" style="padding:6px 12px; font-size:11px; background:none; border:1px solid #ff6b6b; color:#ff6b6b; border-radius:6px; cursor:pointer;">Refuser</button>
                    </div>
                </div>`;
            }));
            container.innerHTML = blocs.join('');
        } catch (err) {
            console.error('Erreur chargement gérants:', err);
        }
    };

    window.validerGerant = async function(id) {
        const select = document.getElementById(`boutiqueSelect_${id}`);
        if (!select || !select.value) return showConfirm(false, "Boutique requise", "Veuillez choisir une boutique à attribuer à ce gérant.");
        const shop_key = select.value;
        const nom_boutique = select.selectedOptions[0].dataset.nom;
        try {
            const res = await fetch(`http://localhost:3000/api/admin/valider-gerant/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
                body: JSON.stringify({ shop_key, nom_boutique })
            });
            const data = await res.json();
            if (!res.ok) return showConfirm(false, "Erreur", data.message);
            showConfirm(true, "Validé !", `Le gérant gère maintenant ${nom_boutique}.`);
            chargerGerantsEnAttente();
            loadAdminGerants();
        } catch (err) {
            showConfirm(false, "Erreur", "Impossible de valider.");
        }
    };

    window.refuserGerant = async function(id) {
        if (!confirm('Refuser cette demande de gérant ?')) return;
        try {
            const res = await fetch(`http://localhost:3000/api/admin/gerants/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
            });
            const data = await res.json();
            if (!res.ok) return showConfirm(false, "Erreur", data.message);
            showConfirm(true, "Demande refusée", "La demande a été supprimée.");
            chargerGerantsEnAttente();
        } catch (err) {
            showConfirm(false, "Erreur", "Impossible de refuser.");
        }
    };

    // Formulaire ajout gérant (admin)
    const adminAddGerantForm = document.getElementById('adminAddGerantForm');
    const adminGerantCategorieSelect = document.getElementById('adminGerantCategorie');
    const adminGerantShopKeySelect = document.getElementById('adminGerantShopKey');

    // Remplir le select catégorie avec toutes les catégories du site
    if (adminGerantCategorieSelect) {
        adminGerantCategorieSelect.innerHTML = '<option value="">-- Catégorie --</option>' +
            Object.keys(categoryLabels).map(key => `<option value="${key}">${escapeHtml(categoryLabels[key])}</option>`).join('');

        adminGerantCategorieSelect.addEventListener('change', async () => {
            const cat = adminGerantCategorieSelect.value;
            if (!adminGerantShopKeySelect) return;
            if (!cat) {
                adminGerantShopKeySelect.innerHTML = '<option value="">-- Choisir d\'abord une catégorie --</option>';
                return;
            }
            adminGerantShopKeySelect.innerHTML = '<option value="">Chargement...</option>';
            const shops = boutiqueParCategorie[cat] || [];
            let prisesKeys = [];
            try {
                const pr = await fetch(`http://localhost:3000/api/admin/boutiques-prises/${cat}`, {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                });
                const prises = await pr.json();
                prisesKeys = prises.map(p => p.shop_key);
            } catch (e) {}
            adminGerantShopKeySelect.innerHTML = '<option value="">-- Choisir une boutique --</option>' +
                shops.map((s, i) => {
                    const key = `${cat}_${i}`;
                    const occupe = prisesKeys.includes(key);
                    return `<option value="${key}" data-nom="${escapeHtml(s.nom)}" ${occupe ? 'disabled' : ''}>${escapeHtml(s.nom)}${occupe ? ' (déjà attribuée)' : ''}</option>`;
                }).join('');
        });
    }

    if (adminAddGerantForm) {
        adminAddGerantForm.addEventListener('submit', async e => {
            e.preventDefault();
            const nom = document.getElementById('adminGerantNom').value;
            const email = document.getElementById('adminGerantEmail').value;
            const password = document.getElementById('adminGerantPassword').value;
            const categorie = document.getElementById('adminGerantCategorie').value;
            const shopSelect = document.getElementById('adminGerantShopKey');
            const shop_key = shopSelect ? shopSelect.value : '';
            const nom_boutique = shopSelect && shopSelect.selectedOptions[0] ? shopSelect.selectedOptions[0].dataset.nom : '';

            if (!nom || !email || !password || !categorie || !shop_key) {
                return showConfirm(false, "Erreur", "Tous les champs sont requis, y compris la boutique.");
            }

            try {
                // 1. Inscrire le gérant (statut en_attente)
                const resReg = await fetch('http://localhost:3000/api/auth/register-gerant', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ nom, email, password, categorie_boutique: categorie, telephone: '' })
                });
                const dataReg = await resReg.json();
                if (!resReg.ok) return showConfirm(false, "Erreur", dataReg.message);

                // 2. Récupérer son id et le valider directement avec la boutique choisie
                const resList = await fetch('http://localhost:3000/api/admin/gerants-en-attente', {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                });
                const enAttente = await resList.json();
                const nouveau = enAttente.find(g => g.email === email);
                if (!nouveau) return showConfirm(false, "Erreur", "Gérant créé mais introuvable pour validation automatique.");

                const resValid = await fetch(`http://localhost:3000/api/admin/valider-gerant/${nouveau.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
                    body: JSON.stringify({ shop_key, nom_boutique })
                });
                const dataValid = await resValid.json();
                if (!resValid.ok) return showConfirm(false, "Erreur", dataValid.message);

                showConfirm(true, "Gérant ajouté !", `${nom} gère maintenant ${nom_boutique}.`);
                e.target.reset();
                if (adminGerantShopKeySelect) adminGerantShopKeySelect.innerHTML = '<option value="">-- Choisir d\'abord une catégorie --</option>';
                chargerGerantsEnAttente();
                loadAdminGerants();
            } catch (err) {
                showConfirm(false, "Erreur", "Impossible d'ajouter le gérant.");
            }
        });
    }
}

function showConfirm(success, title, message) {
    const icon = document.getElementById('confirmIcon');
    const titleEl = document.getElementById('confirmTitle');
    const msgEl = document.getElementById('confirmMessage');
    if (success) {
        icon.className = 'ti ti-circle-check';
        icon.style.color = 'var(--accent-slate)';
    } else {
        icon.className = 'ti ti-alert-circle';
        icon.style.color = '#ff6b6b';
    }
    titleEl.textContent = title;
    msgEl.textContent = message;
    confirmModal.classList.add('open');
    document.getElementById('closeConfirmBtn').onclick = () => confirmModal.classList.remove('open');
    document.getElementById('confirmOkBtn').onclick = () => confirmModal.classList.remove('open');
}

// Fonction pour basculer entre onglets admin
function switchAdminTab(tab) {
    document.getElementById('tabGerants').classList.toggle('active', tab === 'gerants');
    document.getElementById('tabClients').classList.toggle('active', tab === 'clients');
    document.getElementById('adminGerantsSection').style.display = tab === 'gerants' ? 'block' : 'none';
    document.getElementById('adminClientsSection').style.display = tab === 'clients' ? 'block' : 'none';
}

// Ecouteurs onglets client
function setupClientTabs() {
    document.querySelectorAll('.client-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchClientTab(btn.dataset.tab);
        });
    });
}

// Mot de passe oublié
const forgotPasswordLink = document.getElementById('forgotPasswordLink');
const backToLoginBtn = document.getElementById('backToLoginBtn');
const formResetPassword = document.getElementById('formResetPassword');

if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('formLogin').style.display = 'none';
        formResetPassword.style.display = 'block';
    });
}

if (backToLoginBtn) {
    backToLoginBtn.addEventListener('click', () => {
        formResetPassword.style.display = 'none';
        document.getElementById('formLogin').style.display = 'block';
    });
}

if (formResetPassword) {
    formResetPassword.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('resetEmail').value;
        
        try {
            const res = await fetch('http://localhost:3000/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await res.json();
            alert(data.message);
            formResetPassword.style.display = 'none';
            document.getElementById('formLogin').style.display = 'block';
        } catch (err) {
            alert('Erreur de connexion au serveur');
        }
    });
}

// Supprimer un gérant (admin)
async function supprimerGerant(id) {
    if (!confirm(`Supprimer ce gérant ?`)) return;
    try {
        const res = await fetch(`http://localhost:3000/api/admin/gerants/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        if (!res.ok) return showConfirm(false, "Erreur", data.message);
        showConfirm(true, "Gérant supprimé", "Le gérant a été supprimé avec succès.");
        loadAdminGerants();
    } catch (err) {
        showConfirm(false, "Erreur", "Impossible de supprimer le gérant.");
    }
}

// Supprimer un client (admin)
async function supprimerClient(id) {
    if (!confirm(`Supprimer ce client ?`)) return;
    try {
        const res = await fetch(`http://localhost:3000/api/admin/clients/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        if (!res.ok) return showConfirm(false, "Erreur", data.message);
        showConfirm(true, "Client supprimé", "Le client a été supprimé avec succès.");
        loadAdminClients();
    } catch (err) {
        showConfirm(false, "Erreur", "Impossible de supprimer le client.");
    }
}

// Bannir / réactiver un client (admin)
async function bannirClient(id) {
    if (!confirm('Bannir ce client ? Il ne pourra plus se connecter.')) return;
    try {
        const res = await fetch(`http://localhost:3000/api/admin/bannir-client/${id}`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        if (!res.ok) return showConfirm(false, "Erreur", data.message);
        showConfirm(true, "Client banni", "Ce client ne peut plus se connecter.");
        loadAdminClients();
    } catch (err) {
        showConfirm(false, "Erreur", "Impossible de bannir le client.");
    }
}
window.bannirClient = bannirClient;

async function reactiverClient(id) {
    try {
        const res = await fetch(`http://localhost:3000/api/admin/reactiver-client/${id}`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        if (!res.ok) return showConfirm(false, "Erreur", data.message);
        showConfirm(true, "Client réactivé", "Ce client peut de nouveau se connecter.");
        loadAdminClients();
    } catch (err) {
        showConfirm(false, "Erreur", "Impossible de réactiver le client.");
    }
}
window.reactiverClient = reactiverClient;

// Bannir / réactiver un gérant (admin)
async function bannirGerant(id) {
    if (!confirm('Bannir ce gérant ? Il ne pourra plus se connecter ni gérer sa boutique.')) return;
    try {
        const res = await fetch(`http://localhost:3000/api/admin/bannir-gerant/${id}`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        if (!res.ok) return showConfirm(false, "Erreur", data.message);
        showConfirm(true, "Gérant banni", "Ce gérant ne peut plus se connecter.");
        loadAdminGerants();
    } catch (err) {
        showConfirm(false, "Erreur", "Impossible de bannir le gérant.");
    }
}
window.bannirGerant = bannirGerant;

async function reactiverGerant(id) {
    try {
        const res = await fetch(`http://localhost:3000/api/admin/reactiver-gerant/${id}`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        if (!res.ok) return showConfirm(false, "Erreur", data.message);
        showConfirm(true, "Gérant réactivé", "Ce gérant peut de nouveau se connecter.");
        loadAdminGerants();
    } catch (err) {
        showConfirm(false, "Erreur", "Impossible de réactiver le gérant.");
    }
}
window.reactiverGerant = reactiverGerant;

// Charger la liste des gérants pour admin
async function loadAdminGerants() {
    const container = document.getElementById('listeGerantsAdmin');
    if (!container) return;
    try {
        const res = await fetch('http://localhost:3000/api/admin/gerants', {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const gerants = await res.json();
        const actifs = gerants.filter(g => g.statut !== 'en_attente');
        if (actifs.length === 0) {
            container.innerHTML = '<p style="color:var(--text-secondary);">Aucun gérant actif trouvé.</p>';
            return;
        }
        container.innerHTML = actifs.map(g => {
            const banni = g.statut === 'banni';
            const suspendu = g.statut === 'suspendu';
            return `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border-soft); flex-wrap:wrap; gap:8px;">
                <div>
                    <strong>${escapeHtml(g.nom)}</strong> ${banni ? '<span style="color:#ff6b6b;font-size:11px;">(banni)</span>' : suspendu ? '<span style="color:#ff9800;font-size:11px;">(suspendu)</span>' : ''}<br>
                    <small>${escapeHtml(g.email)} - ${escapeHtml(g.nom_boutique || 'Sans boutique')}</small>
                </div>
                <div style="display:flex; gap:6px;">
                    ${(banni || suspendu)
                        ? `<button onclick="reactiverGerant('${g.id}')" style="background:none; border:1px solid #4caf50; color:#4caf50; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px;">Réactiver</button>`
                        : `<button onclick="bannirGerant('${g.id}')" style="background:none; border:1px solid #ff9800; color:#ff9800; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px;">Bannir</button>`
                    }
                    <button onclick="supprimerGerant('${g.id}')" style="background:none; border:1px solid #ff6b6b; color:#ff6b6b; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px;">Supprimer</button>
                </div>
            </div>`;
        }).join('');
    } catch (err) {
        container.innerHTML = '<p style="color:#ff6b6b;">Erreur de chargement.</p>';
    }
}

// Charger la liste des clients pour admin
async function loadAdminClients() {
    const container = document.getElementById('listeClientsAdmin');
    if (!container) return;
    try {
        const res = await fetch('http://localhost:3000/api/admin/clients', {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const clients = await res.json();
        if (clients.length === 0) {
            container.innerHTML = '<p style="color:var(--text-secondary);">Aucun client trouvé.</p>';
            return;
        }
        container.innerHTML = clients.map(c => {
            const banni = c.statut === 'banni';
            return `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border-soft); flex-wrap:wrap; gap:8px;">
                <div>
                    <strong>${escapeHtml(c.nom)}</strong> ${banni ? '<span style="color:#ff6b6b;font-size:11px;">(banni)</span>' : ''}<br>
                    <small>${escapeHtml(c.email)} - Inscrit le ${new Date(c.created_at).toLocaleDateString('fr-FR')}</small>
                </div>
                <div style="display:flex; gap:6px;">
                    ${banni
                        ? `<button onclick="reactiverClient('${c.id}')" style="background:none; border:1px solid #4caf50; color:#4caf50; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px;">Réactiver</button>`
                        : `<button onclick="bannirClient('${c.id}')" style="background:none; border:1px solid #ff9800; color:#ff9800; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px;">Bannir</button>`
                    }
                    <button onclick="supprimerClient('${c.id}')" style="background:none; border:1px solid #ff6b6b; color:#ff6b6b; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px;">Supprimer</button>
                </div>
            </div>`;
        }).join('');
    } catch (err) {
        container.innerHTML = '<p style="color:#ff6b6b;">Erreur de chargement.</p>';
    }
}

// Ajout produit depuis le panel gérant dans shop detail
window.addGerantProduct = function() {
    const image = document.getElementById('gerantProductImage').value;
    const brand = document.getElementById('gerantProductBrand').value;
    if (image && brand && currentCategoryKey) {
        const newId = Date.now();
        produitsParCategorie[currentCategoryKey].push({ id: newId, nom: "Produit", image, brand });
        const grid = document.getElementById('shopProductsGrid');
        if (grid) {
            grid.innerHTML = produitsParCategorie[currentCategoryKey].map(p => createShopProductCard(p)).join('');
        }
        showConfirm(true, "Produit ajouté !", "Le produit a été ajouté à votre boutique.");
    }
};

// Charger l'historique des commandes pour le client
window.chargerHistoriqueClient = async function() {
    const container = document.getElementById('clientPurchasedItems');
    if (!container) return;
    const userId = localStorage.getItem('userId');
    if (!userId) {
        container.innerHTML = '<p style="opacity:0.5;">Connectez-vous pour voir vos achats.</p>';
        return;
    }
    try {
        const res = await fetch(`http://localhost:3000/api/commandes/user/${userId}`);
        const commandes = await res.json();
        if (commandes.length === 0) {
            container.innerHTML = '<p style="opacity:0.5;">Aucun achat pour le moment.</p>';
            return;
        }
        container.innerHTML = commandes.map(c =>
            '<div style="padding:8px 0; border-bottom:1px solid var(--border-soft);">' +
                '<strong>Commande #' + c.id + '</strong><br>' +
                '<span style="font-size:12px; opacity:0.7;">' + new Date(c.created_at).toLocaleDateString('fr-FR') + '</span><br>' +
                '<span style="font-size:13px; color:var(--accent-slate);">' + (c.total || 0).toLocaleString('fr-FR') + ' FCFA</span>' +
            '</div>'
        ).join('');
    } catch (err) {
        container.innerHTML = '<p style="color:#ff6b6b;">Erreur de chargement.</p>';
    }
};

// Charger les commandes pour l'onglet commandes
async function chargerCommandesClient() {
    const container = document.getElementById('clientCommandesList');
    if (!container) return;
    container.innerHTML = '<p style="opacity:0.5;">Chargement...</p>';
}

// Switch client tabs
window.switchClientTab = function(tab) {
    document.querySelectorAll('.client-tab-btn').forEach(btn => {
        btn.style.background = btn.dataset.tab === tab ? 'var(--accent-slate)' : 'var(--card-bg)';
        btn.style.color = btn.dataset.tab === tab ? 'white' : 'var(--text-primary)';
    });
    ['profil', 'commandes', 'achats', 'favoris', 'notifications', 'parametres'].forEach(t => {
        const el = document.getElementById('client' + t.charAt(0).toUpperCase() + t.slice(1) + 'Section');
        if (el) el.style.display = t === tab ? 'block' : 'none';
    });
};

// Charger le profil client
async function loadClientProfil() {
    const container = document.getElementById('clientProfilContent');
    const welcome = document.getElementById('clientWelcome');
    if (!container) return;
    
    const userId = localStorage.getItem('userId');
    const email = localStorage.getItem('userEmail');
    const nom = localStorage.getItem('userName');
    
    if (welcome) welcome.textContent = 'Connecté en tant que : ' + (email || 'Client');
    container.innerHTML = `
        <p><strong>Email :</strong> ${email || '-'}</p>
        <p><strong>Nom :</strong> ${nom || '-'}</p>
        <p><strong>Statut :</strong> Activé</p>
    `;
}

// Switch gerant tabs
window.switchGerantTab = function(tab) {
    document.querySelectorAll('.gerant-tab-btn').forEach(btn => {
        btn.style.background = btn.dataset.tab === tab ? 'var(--accent-slate)' : 'var(--card-bg)';
        btn.style.color = btn.dataset.tab === tab ? 'white' : 'var(--text-primary)';
    });
    ['dashboard', 'boutique', 'produits', 'commandes', 'stats', 'messages', 'parametres'].forEach(t => {
        const el = document.getElementById('gerant' + t.charAt(0).toUpperCase() + t.slice(1) + 'Section');
        if (el) el.style.display = t === tab ? 'block' : 'none';
    });
    if (tab === 'produits') loadGerantProduits();
    if (tab === 'commandes') loadGerantCommandes();
    if (tab === 'boutique') loadGerantBoutique();
};

// Setup gerant tabs event listeners
function setupGerantTabs() {
    document.querySelectorAll('.gerant-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchGerantTab(btn.dataset.tab);
        });
    });
}

// Load gerant dashboard
async function loadGerantDashboard() {
    const container = document.getElementById('gerantDashboardContent');
    if (!container) return;

    const nomBoutique = localStorage.getItem('nomBoutique');
    const categorieBoutique = localStorage.getItem('categorieGerant');

    container.innerHTML = `
        <p><strong>Boutique :</strong> ${escapeHtml(nomBoutique || '-')}</p>
        <p><strong>Catégorie :</strong> ${escapeHtml(categoryLabels[categorieBoutique] || categorieBoutique || '-')}</p>
        <p><strong>Statut :</strong> Actif</p>
    `;
}

// Charger / renommer la boutique du gérant
async function loadGerantBoutique() {
    const container = document.getElementById('gerantBoutiqueContent');
    if (!container) return;
    container.innerHTML = '<p style="opacity:0.5;">Chargement...</p>';

    try {
        const res = await fetch('http://localhost:3000/api/gerant/ma-boutique', {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        const catLabel = categoryLabels[data.categorie_boutique] || data.categorie_boutique || '';

        container.innerHTML = `
            <p style="margin-bottom:6px;"><strong>Catégorie :</strong> ${escapeHtml(catLabel)}</p>
            <p style="margin-bottom:16px; font-size:12px; opacity:.7;">La catégorie de votre boutique ne peut pas être modifiée. Contactez l'administrateur si besoin.</p>
            <form id="formRenommerBoutique">
                <label style="font-size:12px; display:block; margin-bottom:6px;">Nom de votre boutique</label>
                <input type="text" id="nouveauNomBoutique" value="${escapeHtml(data.nom_boutique || '')}" required
                    style="width:100%; padding:10px; margin-bottom:10px; border:1px solid var(--border-soft); border-radius:6px; background:var(--card-bg); color:var(--text-primary);">
                <button type="submit" class="btn-primary" style="width:100%; padding:10px;">Enregistrer le nouveau nom</button>
            </form>
        `;

        const form = document.getElementById('formRenommerBoutique');
        if (form) {
            form.addEventListener('submit', async e => {
                e.preventDefault();
                const nouveauNom = document.getElementById('nouveauNomBoutique').value.trim();
                if (!nouveauNom) return;
                try {
                    const r = await fetch('http://localhost:3000/api/gerant/renommer-boutique', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
                        body: JSON.stringify({ nouveauNom })
                    });
                    const d = await r.json();
                    if (!r.ok) return showConfirm(false, "Erreur", d.message);
                    localStorage.setItem('nomBoutique', d.nom_boutique);
                    showConfirm(true, "Boutique renommée !", `Votre boutique s'appelle maintenant "${d.nom_boutique}".`);
                    loadGerantDashboard();
                } catch (err) {
                    showConfirm(false, "Erreur", "Impossible de renommer la boutique.");
                }
            });
        }
    } catch (err) {
        container.innerHTML = '<p style="color:#ff6b6b;">Erreur de chargement.</p>';
    }
}

// Charger produits du gérant
async function loadGerantProduits() {
    const container = document.getElementById('gerantProducts');
    if (!container) return;
    container.innerHTML = '<p style="opacity:0.5;">Chargement...</p>';
    
    try {
        const res = await fetch('http://localhost:3000/api/produits/gerant', {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const produits = await res.json();
        if (produits.length === 0) {
            container.innerHTML = '<p style="opacity:0.5;">Aucun produit.</p>';
            return;
        }
        container.innerHTML = produits.map(p => 
            '<div style="padding:8px 0; border-bottom:1px solid var(--border-soft); font-size:12px;">' +
                '<strong>' + (p.nom || 'Produit') + '</strong> - ' + (p.brand || '') + '<br>' +
                '<span>' + (p.prix || 0).toLocaleString('fr-FR') + ' FCFA</span>' +
            '</div>'
        ).join('');
    } catch (err) {
        container.innerHTML = '<p style="color:#ff6b6b;">Erreur de chargement.</p>';
    }
}

// Charger commandes du gérant
async function loadGerantCommandes() {
    const container = document.getElementById('gerantCommandesList');
    if (!container) return;
    container.innerHTML = '<p style="opacity:0.5;">Chargement...</p>';
    
    try {
        const res = await fetch('http://localhost:3000/api/commandes/gerant', {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const commandes = await res.json();
        if (commandes.length === 0) {
            container.innerHTML = '<p style="opacity:0.5;">Aucune commande.</p>';
            return;
        }
        container.innerHTML = commandes.map(c =>
            '<div style="padding:8px 0; border-bottom:1px solid var(--border-soft); font-size:12px;">' +
                '<strong>Commande #' + c.id + '</strong><br>' +
                '<span>' + c.methode_paiement + ' - ' + (c.total || 0).toLocaleString('fr-FR') + ' FCFA</span>' +
            '</div>'
        ).join('');
    } catch (err) {
        container.innerHTML = '<p style="color:#ff6b6b;">Erreur de chargement.</p>';
    }
}