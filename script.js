// Base de datos de productos
const products = [
    // EXTRACTORES MANUALES
    {
        id: 1,
        name: "Extractor Manual NIKI",
        description: "Extractor manual de alta calidad, libre de BPA 0%.",
        price: 90,
        category: "manual",
        features: ["BPA 0%", "Succión ajustable", "Fácil de limpiar", "No incluye entrega a domicilio"],
        icon: "fas fa-hand-holding-medical"
    },
    {
        id: 2,
        name: "Extractor Manual HAHA PRINCE",
        description: "Extractor manual con succionador de doble nivel, libre de BPA 0%.",
        price: 120,
        category: "manual",
        features: ["BPA 0%", "Succionador doble nivel", "Diseño ergonómico", "No incluye entrega a domicilio"],
        icon: "fas fa-hand-holding-heart"
    },
    // EXTRACTORES ELÉCTRICOS
    {
        id: 3,
        name: "Extractor RH-289",
        description: "Extractor eléctrico inalámbrico con 3 modos y 9 niveles ajustables.",
        price: 320,
        category: "electric",
        features: ["3 modos: masaje, succión, automático", "9 niveles ajustables", "Bajo ruido", "Portable USB"],
        icon: "fas fa-bolt"
    },
    {
        id: 4,
        name: "Extractor Eléctrico Alta Fuerza",
        description: "Extractor eléctrico con 2 modos de succión y 5 niveles.",
        price: 300,
        category: "electric",
        features: ["2 modos: masaje y extracción", "5 niveles de succión", "Conexión eléctrica", "Incluye cable USB"],
        icon: "fas fa-plug"
    },
    {
        id: 5,
        name: "Extractor Doble DR GYM",
        description: "Extractor eléctrico doble con sistema de extracción con manguera.",
        price: 350,
        category: "electric",
        features: ["Extractor doble", "2 teteros anti-gases", "Funciona con USB", "Libre de BPA"],
        icon: "fas fa-dumbbell"
    },
    {
        id: 6,
        name: "Extractor MY-376",
        description: "Extractor eléctrico con pantalla LED táctil y batería recargable.",
        price: 400,
        category: "electric",
        features: ["3 modos y 9 niveles", "Batería recargable", "Pantalla LED táctil", "Ruido <60dB"],
        icon: "fas fa-mobile-alt"
    },
    {
        id: 7,
        name: "Extractor MY-373",
        description: "Extractor portátil con 4 modos y 12 niveles ajustables.",
        price: 450,
        category: "electric",
        features: ["4 modos de funcionamiento", "12 niveles ajustables", "Sistema cerrado antireflujo", "Diseño a prueba de caídas"],
        icon: "fas fa-shield-alt"
    },
    {
        id: 8,
        name: "Extractor MY-379",
        description: "Extractor portátil con 4 modos y 12 niveles para bombeo eficiente.",
        price: 480,
        category: "electric",
        features: ["4 modos de funcionamiento", "12 niveles ajustables", "Sistema cerrado", "Bombeo cómodo e indoloro"],
        icon: "fas fa-baby"
    },
    {
        id: 9,
        name: "Extractor RH-668",
        description: "Extractor eléctrico todo en uno con diseño invisible bajo la ropa.",
        price: 550,
        category: "electric",
        features: ["3 modos y 9 niveles", "Diseño todo en uno", "Silicona grado alimenticio", "Incluye vaso de vidrio"],
        icon: "fas fa-user-secret"
    },
    {
        id: 10,
        name: "Extractor MY-382.1",
        description: "Extractor eléctrico con 4 modos, 12 niveles e incluye repuestos.",
        price: 620,
        category: "electric",
        features: ["4 modos de funcionamiento", "12 niveles ajustables", "Incluye repuestos", "2 bridas de 21 y 19 mm"],
        icon: "fas fa-box"
    },
    {
        id: 11,
        name: "Extractor MY-375",
        description: "Extractor eléctrico con 4 modos, 12 niveles y capacidad de 210ml.",
        price: 550,
        category: "electric",
        features: ["4 modos de funcionamiento", "12 niveles ajustables", "Capacidad 210ml", "Incluye repuestos"],
        icon: "fas fa-tint"
    },
    {
        id: 12,
        name: "Extractor S21",
        description: "Extractor de leche con garantía de un año y múltiples accesorios.",
        price: 800,
        category: "electric",
        features: ["Garantía de 1 año", "Cubre Polvo", "3 bridas (21,19,15 mm)", "10 Bolsitas pre-esterilizadas", "Cable de carga", "Ajustador para brasier"],
        icon: "fas fa-award"
    },
    {
        id: 13,
        name: "Extractor S32",
        description: "Extractor de leche con garantía de un año y múltiples accesorios.",
        price: 900,
        category: "electric",
        features: ["Garantía de 1 año", "Incluye repuesto", "3 bridas (21,19,15 mm)", "Bolsitas pre-esterilizadas", "Cubre Polvo"],
        icon: "fas fa-award"
    },
    {
        id: 14,
        name: "Extractor S33",
        description: "Extractor de leche más cómodo y con menos ruido.",
        price: 1000,
        category: "electric",
        features: ["3 bridas (21,19,15 mm)", "Cubre polvo", "10 Bolsitas pre-esterilizadas", "Cable de carga", "Ajustador para brasier", "Máxima portabilidad", "Bajo nivel de ruido", "Diseño antireflujo", "Garantía de 1 año"],
        icon: "fas fa-volume-mute"
    },
    // ACCESORIOS
    {
        id: 15,
        name: "Bolsas de Almacenamiento 200ml (30 unidades)",
        description: "Bolsitas de almacenamiento para leche materna.",
        price: 60,
        category: "accessories",
        features: ["30 unidades", "Capacidad 200ml", "Pre-esterilizadas"],
        icon: "fas fa-archive"
    },
    {
        id: 16,
        name: "Insertos de Brida 19 o 21 mm",
        description: "Insertos de brida para adaptadores de pezón.",
        price: 30,
        category: "accessories",
        features: ["Medidas 19 o 21 mm", "Compatibles con múltiples extractores"],
        icon: "fas fa-circle"
    },
    {
        id: 17,
        name: "Insertos de Brida 17 o 15 mm",
        description: "Insertos de brida pequeños para pezones más pequeños.",
        price: 60,
        category: "accessories",
        features: ["Medidas 17 o 15 mm", "Para pezones más pequeños"],
        icon: "fas fa-circle-notch"
    },
    {
        id: 18,
        name: "Recolectoras de Leche (6 piezas)",
        description: "Recolectoras de leche materna para uso práctico.",
        price: 65,
        category: "accessories",
        features: ["6 piezas", "Fáciles de usar", "Compatibles con múltiples sistemas"],
        icon: "fas fa-fill-drip"
    },
    {
        id: 19,
        name: "Vasos de Almacenamiento (6 unidades)",
        description: "Vasos para almacenamiento de leche materna.",
        price: 100,
        category: "accessories",
        features: ["6 unidades", "Fáciles de esterilizar", "Tapa segura"],
        icon: "fas fa-wine-glass-alt"
    },
    {
        id: 20,
        name: "Calentador de Biberones",
        description: "Calentador portátil para biberones con múltiples adaptadores.",
        price: 350,
        category: "accessories",
        features: ["Portátil y compacto", "4 temperaturas ajustables", "6 adaptadores incluidos", "Carga USB-C"],
        icon: "fas fa-thermometer-half"
    },
    {
        id: 21,
        name: "Bolsas de Almacenamiento 200ml (60 unidades)",
        description: "Pack económico de 60 bolsas de almacenamiento.",
        price: 110,
        category: "accessories",
        features: ["60 unidades", "Capacidad 200ml", "Ahorro en cantidad"],
        icon: "fas fa-shopping-bag"
    }
];

// Carrito de compras
let cart = JSON.parse(localStorage.getItem('siMamaCart')) || [];

// DOM cargado
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    loadProducts();
    loadProductsByCategory();
    initTabs();
    initCart();
    initContactForm();
    initClientModal();
    updateCartCount();
    initSmoothScroll();
});

// Menú móvil
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    mobileMenuBtn.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Cargar productos
function loadProducts() {
    const productsContainer = document.getElementById('productsContainer');
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
}

function loadProductsByCategory() {
    const manualProducts = document.getElementById('manualProducts');
    const electricProducts = document.getElementById('electricProducts');
    const accessoryProducts = document.getElementById('accessoryProducts');
    
    manualProducts.innerHTML = '';
    electricProducts.innerHTML = '';
    accessoryProducts.innerHTML = '';
    
    const manualProductsList = products.filter(p => p.category === 'manual');
    const electricProductsList = products.filter(p => p.category === 'electric');
    const accessoryProductsList = products.filter(p => p.category === 'accessories');
    
    manualProductsList.forEach(product => {
        const productCard = createProductCard(product);
        manualProducts.appendChild(productCard);
    });
    
    electricProductsList.forEach(product => {
        const productCard = createProductCard(product);
        electricProducts.appendChild(productCard);
    });
    
    accessoryProductsList.forEach(product => {
        const productCard = createProductCard(product);
        accessoryProducts.appendChild(productCard);
    });
}

function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card fade-in';
    productCard.dataset.category = product.category;
    
    const priceDisplay = product.price > 0 ? `${product.price} Bs.` : "Consultar precio";
    
    productCard.innerHTML = `
        <div class="product-image">
            <i class="${product.icon}"></i>
            <div class="product-badge">${product.category === 'manual' ? 'Manual' : product.category === 'electric' ? 'Eléctrico' : 'Accesorio'}</div>
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <ul class="product-features">
                ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
            </ul>
            <div class="product-price">${priceDisplay}</div>
            <div class="product-actions">
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Agregar
                </button>
                <button class="btn-details" onclick="showProductDetails(${product.id})">
                    <i class="fas fa-info-circle"></i> Detalles
                </button>
            </div>
        </div>
    `;
    
    return productCard;
}

function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let details = `Detalles de ${product.name}:\n\n`;
    details += `${product.description}\n\n`;
    details += `Categoría: ${product.category === 'manual' ? 'Extractor Manual' : product.category === 'electric' ? 'Extractor Eléctrico' : 'Accesorio'}\n`;
    details += `Precio: ${product.price > 0 ? `${product.price} Bs.` : "Consultar precio"}\n\n`;
    details += `Características:\n`;
    product.features.forEach(feature => {
        details += `• ${feature}\n`;
    });
    details += `\n¿Te interesa este producto? Llámanos al 62303015 o agrégalo al carrito.`;
    
    alert(details);
}

// Pestañas de categorías
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterProducts(category);
        });
    });
}

function filterProducts(category) {
    const productCards = document.querySelectorAll('#productsContainer .product-card');
    
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.classList.add('fade-in');
            }, 10);
        } else {
            card.classList.remove('fade-in');
            card.style.display = 'none';
        }
    });
}

// Carrito de compras
function initCart() {
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    cartIcon.addEventListener('click', function(e) {
        e.preventDefault();
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        updateCartDisplay();
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    });
    
    cartOverlay.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    });
    
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) return;
        
        // Mostrar modal para datos del cliente
        document.getElementById('clientModal').classList.add('active');
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    });
}

// Modal para datos del cliente
function initClientModal() {
    const clientModal = document.getElementById('clientModal');
    const cancelOrder = document.getElementById('cancelOrder');
    const confirmOrder = document.getElementById('confirmOrder');
    
    cancelOrder.addEventListener('click', function() {
        clientModal.classList.remove('active');
    });
    
    confirmOrder.addEventListener('click', function() {
        const clientName = document.getElementById('clientName').value.trim();
        const clientPhone = document.getElementById('clientPhone').value.trim();
        const clientAddress = document.getElementById('clientAddress').value.trim();
        const clientNotes = document.getElementById('clientNotes').value.trim();
        
        if (!clientName || !clientPhone) {
            alert('Por favor, completa al menos tu nombre y teléfono');
            return;
        }
        
        // Enviar pedido por WhatsApp
        sendOrderToWhatsApp(clientName, clientPhone, clientAddress, clientNotes);
        
        // Cerrar modal
        clientModal.classList.remove('active');
        
        // Limpiar formulario
        document.getElementById('clientName').value = '';
        document.getElementById('clientPhone').value = '';
        document.getElementById('clientAddress').value = '';
        document.getElementById('clientNotes').value = '';
    });
}

// Función para enviar pedido por WhatsApp
function sendOrderToWhatsApp(name, phone, address, notes) {
    let mensaje = `*¡NUEVO PEDIDO SI MAMA!*%0A%0A`;
    mensaje += `*Cliente:* ${name}%0A`;
    mensaje += `*Teléfono:* ${phone}%0A`;
    
    if (address) {
        mensaje += `*Dirección:* ${address}%0A`;
    }
    
    mensaje += `%0A*DETALLE DEL PEDIDO:*%0A`;
    
    let total = 0;
    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        mensaje += `${index + 1}. *${item.name}*%0A`;
        mensaje += `   Cantidad: ${item.quantity}%0A`;
        mensaje += `   Precio unitario: ${item.price} Bs.%0A`;
        mensaje += `   Subtotal: ${subtotal} Bs.%0A%0A`;
    });
    
    mensaje += `*TOTAL A PAGAR: ${total} Bs.*%0A%0A`;
    
    if (notes) {
        mensaje += `*Notas del cliente:*%0A${notes}%0A%0A`;
    }
    
    mensaje += `*Fecha:* ${new Date().toLocaleString('es-BO')}%0A`;
    mensaje += `*Estado:* Pendiente%0A%0A`;
    mensaje += `_Este pedido fue generado desde la página web_`;
    
    // Tu número de WhatsApp (cámbialo si es diferente)
    const whatsappNumber = "59162303015";
    
    // Abrir WhatsApp con el mensaje
    window.open(`https://wa.me/${whatsappNumber}?text=${mensaje}`, '_blank');
    
    // Vaciar carrito después de enviar
    cart = [];
    localStorage.setItem('siMamaCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    
    // Mostrar confirmación
    alert('¡Pedido enviado por WhatsApp! Revisa tu WhatsApp para confirmar el pedido.');
}

// Funciones del carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            icon: product.icon
        });
    }
    
    localStorage.setItem('siMamaCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    
    // Mostrar confirmación con icono
    showNotification(`${product.name} agregado al carrito`);
}

function showNotification(message) {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
    
    // Agregar animaciones CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const totalAmount = document.getElementById('totalAmount');
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartTotal.style.display = 'none';
        checkoutBtn.style.display = 'none';
        return;
    }
    
    emptyCart.style.display = 'none';
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-img">
                <i class="${item.icon}"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} Bs. x ${item.quantity}</div>
                <div class="cart-item-total">${itemTotal} Bs.</div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    totalAmount.textContent = total;
    cartTotal.style.display = 'block';
    checkoutBtn.style.display = 'block';
}

function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        localStorage.setItem('siMamaCart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('siMamaCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

// Formulario de contacto
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Enviar consulta por WhatsApp
        let whatsappMsg = `*CONSULTA DESDE PÁGINA WEB*%0A%0A`;
        whatsappMsg += `*Nombre:* ${formData.name}%0A`;
        whatsappMsg += `*Email:* ${formData.email || 'No proporcionado'}%0A`;
        whatsappMsg += `*Teléfono:* ${formData.phone}%0A`;
        whatsappMsg += `*Asunto:* ${formData.subject}%0A`;
        whatsappMsg += `*Mensaje:*%0A${formData.message}%0A%0A`;
        whatsappMsg += `_Enviado el ${new Date().toLocaleString('es-BO')}_`;
        
        window.open(`https://wa.me/59162303015?text=${whatsappMsg}`, '_blank');
        
        // Mostrar mensaje de éxito
        successMessage.style.display = 'block';
        contactForm.reset();
        
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    });
}

// Navegación suave
function initSmoothScroll() {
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
}