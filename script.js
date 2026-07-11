// Arreglo de Platos con Categorías (Simulación de API/Base de Datos)
const menuData = [
    {
        id: 1, category: "Entradas", name: "Bruschettas Clásicas",
        description: "Pan rústico tostado con tomate fresco, ajo, albahaca y aceite de oliva extra virgen.",
        price: "$15.000",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2, category: "Entradas", name: "Calamares Fritos",
        description: "Anillos de calamar rebozados crujientes, servidos con salsa tártara de la casa.",
        price: "$10.000",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3, category: "Platos Fuertes", name: "Hamburguesa Rústica",
        description: "Doble carne, queso cheddar, tocineta crujiente, aros de cebolla y salsa BBQ.",
        price: "$15.500",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4, category: "Platos Fuertes", name: "Salmón a la Parrilla",
        description: "Filete de salmón sobre cama de espárragos asados y suave puré de papa.",
        price: "$22.000",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5, category: "Platos Fuertes", name: "Pasta Carbonara",
        description: "Tradicional pasta con panceta, queso pecorino, yema de huevo y pimienta negra.",
        price: "$16.000",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6, category: "Postres", name: "Tiramisú",
        description: "Clásico postre italiano con capas de bizcocho empapado en café y queso mascarpone.",
        price: "$7.000",
        image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7, category: "Postres", name: "Volcán de Chocolate",
        description: "Pastel de chocolate caliente con centro líquido, servido con helado de vainilla.",
        price: "$9.000",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 8, "category": "Bebidas", "name": "Coca-Cola",
        "description": "El clásico refresco carbonatado de cola, servido bien frío. Ideal para acompañar tus comidas.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 9,
        "category": "Bebidas",
        "name": "Limonada Natural",
        "description": "Refrescante limonada preparada al instante con limones recién exprimidos y un toque de menta.",
        "price": "$3.000",
        "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 10,
        "category": "Bebidas",
        "name": "Jugo de Naranja",
        "description": "100% natural, extraído de naranjas dulces y servido sin azúcar añadida.",
        "price": "$3.500",
        "image": "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 11,
        "category": "Bebidas",
        "name": "Té Helado de Durazno",
        "description": "Té negro frío infusionado con notas de durazno dulce y servido con mucho hielo.",
        "price": "$3.000",
        "image": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 12,
        "category": "Bebidas",
        "name": "Smoothie de Frutos Rojos",
        "description": "Batido cremoso de fresas, moras y frambuesas con un toque de yogurt natural.",
        "price": "$4.500",
        "image": "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 13,
        "category": "Bebidas",
        "name": "Sprite",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 14,
        "category": "Bebidas",
        "name": "Sprite1",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 15,
        "category": "Bebidas",
        "name": "Sprite2",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 16,
        "category": "Bebidas",
        "name": "Sprite3",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 17,
        "category": "Bebidas",
        "name": "Sprite4",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 18,
        "category": "Bebidas",
        "name": "Sprite5",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        "id": 19,
        "category": "Bebidas",
        "name": "Sprite6",
        "description": "Refresco carbonatado sabor lima-limón, crujiente y refrescante.",
        "price": "$2.500",
        "image": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    }
];

// NUEVO: Variables globales para controlar la paginación del menú
let currentLimit = 10;
let activeCategory = 'Entradas';

// Función para renderizar el menú dinámicamente según la pestaña seleccionada
function renderMenu(category, isLoadMore = false) {
    const menuContainer = document.getElementById('dynamic-menu-container');

    // NUEVO: Lógica para saber si estamos cambiando de pestaña o cargando más
    if (!isLoadMore) {
        // Si es una pestaña nueva, reiniciamos valores
        currentLimit = 10;
        activeCategory = category;
        menuContainer.scrollLeft = 0; // Resetear scroll al inicio
    }

    // 2. Filtramos los platos
    const filteredDishes = menuData.filter(dish => dish.category === activeCategory);
    
    // NUEVO: Cortamos el arreglo para mostrar solo hasta el límite actual
    const dishesToRender = filteredDishes.slice(0, currentLimit);

    // 3. Generamos el HTML (con la optimización de lazy loading incluida)
    let htmlContent = dishesToRender.map(dish => `
        <div class="carousel-item"> 
            <div class="card dish-card">
                <div class="card-image" style="background-color: #f5f5f5; min-height: 220px;">
                    <img src="${dish.image}" alt="${dish.name}" loading="lazy" style="width: 100%; height: 220px; object-fit: cover;">
                </div>
                <div class="card-content">
                    <span class="card-title truncate grey-text text-darken-4 font-weight-bold" title="${dish.name}"><b>${dish.name}</b></span>
                    <p class="grey-text">${dish.description}</p>
                    <div class="price-tag">
                        <span>${dish.price}</span>
                        <button class="btn-floating btn-small waves-effect waves-light bg-brand" onclick="addToCart(${dish.id})">
                            <i class="material-icons">add</i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // NUEVO: Si aún quedan productos por mostrar en esta categoría, agregamos el botón "Ver más"
    if (filteredDishes.length > currentLimit) {
        htmlContent += `
            <div class="carousel-item" style="display: flex; align-items: center; justify-content: center;"> 
                <div class="card dish-card" style="box-shadow: none; background: transparent; justify-content: center; align-items: center; border: 2px dashed var(--brand-color); cursor: pointer;" onclick="loadMoreMenu()">
                    <div style="text-align: center; padding: 20px;">
                        <i class="material-icons brand-text" style="font-size: 3rem;">add_circle_outline</i>
                        <h5 class="brand-text">Ver más</h5>
                        <p class="grey-text">Cargar más platillos</p>
                    </div>
                </div>
            </div>
        `;
    }

    // NUEVO: Manejo inteligente de la inyección HTML para no perder el scroll
    if (isLoadMore) {
        // Si estamos cargando más, guardamos la posición del scroll antes de inyectar
        const currentScroll = menuContainer.scrollLeft;
        menuContainer.innerHTML = htmlContent;
        menuContainer.scrollLeft = currentScroll; // Restauramos la posición
        M.Tooltip.init(document.querySelectorAll('.tooltipped'));
    } else {
        // Si es pestaña nueva, hacemos la animación suave
        menuContainer.style.opacity = 0;
        setTimeout(() => {
            menuContainer.innerHTML = htmlContent;
            menuContainer.style.opacity = 1;
            menuContainer.style.transition = 'opacity 0.5s ease-in';
            M.Tooltip.init(document.querySelectorAll('.tooltipped'));
        }, 200);
    }
}

//NUEVO: Función que se ejecuta al presionar "Ver más"
function loadMoreMenu() {
    currentLimit += 10; // Aumentamos el límite de 10 en 10
    renderMenu(activeCategory, true); // Re-renderizamos indicando que es un "Cargar más"
}

document.addEventListener('DOMContentLoaded', function () {
    // ... [Tu código anterior de inicialización de Materialize] ...

    // ================= LÓGICA DEL CARRUSEL DEL MENÚ ================= //
    const menuTrack = document.getElementById('dynamic-menu-container');
    const menuPrevBtn = document.querySelector('.prev-btn-menu');
    const menuNextBtn = document.querySelector('.next-btn-menu');

    if (menuTrack && menuPrevBtn && menuNextBtn) {
        const getMenuScrollAmount = () => {
            const item = menuTrack.querySelector('.carousel-item');
            return item ? item.offsetWidth + 15 : 0; // El gap es 15px según nuestro CSS
        };

        menuNextBtn.addEventListener('click', () => {
            menuTrack.scrollLeft += getMenuScrollAmount();
        });

        menuPrevBtn.addEventListener('click', () => {
            menuTrack.scrollLeft -= getMenuScrollAmount();
        });
    }

    // ================= LÓGICA DEL CARRUSEL DE GALERÍA ================= //

});



// ================= INICIALIZACIÓN DE MATERIALIZE CUANDO CARGA EL DOM =================
document.addEventListener('DOMContentLoaded', function () {

    // Inicializar Modales y configurar el evento onOpenStart para calcular el carrito
    M.Modal.init(document.querySelectorAll('.modal'), {
        onOpenStart: function (modalElement) {
            if (modalElement.id === 'cart-modal') {
                renderCartModal();
            }
        }
    });

    // 1. Navbar Móvilf
    M.Sidenav.init(document.querySelectorAll('.sidenav'));

    // 2. Slider Principal
    M.Slider.init(document.querySelectorAll('.slider'), {
        indicators: true,
        height: window.innerHeight * 0.9, // 90% del alto de la pantalla
        duration: 450,
        interval: 4500
    });

    // 3. ScrollSpy (Actualiza la URL al navegar por el sitio)
    M.ScrollSpy.init(document.querySelectorAll('.scrollspy'));

    // 4. Tabs del menú
    M.Tabs.init(document.querySelectorAll('.tabs'));

    // 5. Galería de imágenes expandibles
    M.Materialbox.init(document.querySelectorAll('.materialboxed'));

    // 6. Carrusel de Testimonios
    M.Carousel.init(document.querySelectorAll('.carousel.carousel-slider'), {
        fullWidth: true,
        indicators: true
    });

    // 7. Inputs del Formulario (Fecha, Hora, Selectores)
    M.Datepicker.init(document.querySelectorAll('.datepicker'), {
        format: 'dd/mm/yyyy',
        minDate: new Date()
    });
    M.Timepicker.init(document.querySelectorAll('.timepicker'));
    M.FormSelect.init(document.querySelectorAll('select'));

    // 8. Botón Flotante (FAB) y Tooltips
    M.FloatingActionButton.init(document.querySelectorAll('.fixed-action-btn'));
    M.Tooltip.init(document.querySelectorAll('.tooltipped'));

    // Renderizar la primera pestaña por defecto (Entradas) al cargar la página
    renderMenu('Entradas');

    // ================= LÓGICA DEL FORMULARIO DE RESERVAS =================
    const form = document.getElementById('reservation-form');
    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Evita que la página se recargue

        // Simulación de envío
        const nombre = document.getElementById('name').value;

        // Disparar Notificación Toast de Materialize
        M.toast({
            html: `<i class="material-icons left">check_circle</i> ¡Reserva confirmada, ${nombre}! Te esperamos.`,
            classes: 'green rounded',
            displayLength: 4000
        });

        // Limpiar el formulario después de enviar
        form.reset();
    });
});


// ================= LÓGICA DEL CARRUSEL DE GALERÍA DE IMÁGENES =================//

document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('gallery-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    // Función para calcular el desplazamiento
    const getScrollAmount = () => {
        const item = document.querySelector('.carousel-item');
        // Sumamos el ancho del elemento más el gap
        return item.offsetWidth + 15;
    };

    nextBtn.addEventListener('click', () => {
        track.scrollLeft += getScrollAmount();
    });

    prevBtn.addEventListener('click', () => {
        track.scrollLeft -= getScrollAmount();
    });
});

// ================= FIN LÓGICA DEL CARRUSEL DE GALERÍA DE IMÁGENES =================//

// ================= LÓGICA DEL CARRITO DE COMPRAS ================= //

// Nuestro estado global para el carrito
let cart = [];

// Función para agregar productos
function addToCart(dishId) {
    const dish = menuData.find(d => d.id === dishId);
    const existingItem = cart.find(item => item.id === dishId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        // NUEVO: Quitamos el '$' y TODOS los puntos '.' para convertir "15.000" en el número entero 15000
        const priceNumber = parseInt(dish.price.replace('$', '').replace(/\./g, ''), 10);
        cart.push({ ...dish, quantity: 1, priceNum: priceNumber });
    }

    updateCartBadge();
    M.toast({ html: `<i class="material-icons left">check</i> ${dish.name} añadido`, classes: 'green darken-1 rounded' });
}

// Función para actualizar el número en el ícono del carrito
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
    }
}

// Función para eliminar un producto del carrito
function removeFromCart(dishId) {
    cart = cart.filter(item => item.id !== dishId);
    updateCartBadge();
    renderCartModal(); // Re-renderizamos para que desaparezca visualmente
}


// Función para construir el HTML dentro del modal (ACTUALIZADA)
function renderCartModal() {
    const cartContainer = document.getElementById('cart-items');
    const totalContainer = document.getElementById('cart-total');

    // Controles de interfaz nuevos
    const checkoutForm = document.getElementById('checkout-form');
    const btnConfirm = document.getElementById('btn-confirm-order');

    let htmlContent = '';
    let grandTotal = 0;

    const formatCOP = (num) => '$' + num.toLocaleString('es-CO');

    if (cart.length === 0) {
        htmlContent = '<li class="collection-item center-align grey-text">Tu carrito está vacío. ¡Anímate a probar algo delicioso!</li>';

        // Ocultamos el formulario y deshabilitamos el botón si está vacío
        checkoutForm.style.display = 'none';
        btnConfirm.classList.add('disabled');
    } else {
        cart.forEach(item => {
            const subtotal = item.priceNum * item.quantity;
            grandTotal += subtotal;

            // NUEVO: Estructura HTML flexbox para los items del carrito
            htmlContent += `
                <li class="collection-item avatar">
                    <img src="${item.image}" alt="${item.name}" class="circle object-cover">
                    
                    <div class="cart-item-info">
                        <span class="title font-weight-bold" style="font-size: 1.1rem; color: #333;"><b>${item.name}</b></span>
                        
                        <div style="display: flex; align-items: center; margin-top: 8px; margin-bottom: 5px;">
                            <span class="grey-text" style="margin-right: 15px;">${item.price}</span>
                            
                            <div style="display: inline-flex; align-items: stretch; border: 1px solid #e0e0e0; border-radius: 4px; overflow: hidden; min-width: 120px;">
    
                            <button class="btn-flat" style="margin: 0; padding: 0; width: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer;" onclick="decreaseQuantity(${item.id})">
                                <i class="material-icons" style="font-size: 1.2rem; margin: 0;">remove</i>
                            </button>
                            
                            <span style="flex-grow: 1; display: flex; align-items: center; justify-content: center; font-weight: bold; background: #f9f9f9; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0; padding: 8px 15px;">
                                ${item.quantity}
                            </span>
                            
                            <button class="btn-flat" style="margin: 0; padding: 0; width: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer;" onclick="increaseQuantity(${item.id})">
                                <i class="material-icons" style="font-size: 1.2rem; margin: 0;">add</i>
                            </button>

                        </div>
                        </div>
                        <div class="input-field" style="margin-top: 10px; margin-bottom: 0;">
                            <i class="material-icons prefix" style="font-size: 1.2rem; top: 10px;">edit_note</i>
                            <input type="text" 
                                   placeholder="Notas (ej. sin cebolla)" 
                                   value="${item.note || ''}" 
                                   onchange="updateItemNote(${item.id}, this.value)"
                                   style="height: 2rem; margin-bottom: 0; font-size: 0.9rem; border-bottom: 1px solid #e0e0e0;">
                        </div>
                    </div>

                    <div class="cart-item-actions">
                        <span class="brand-text font-weight-bold" style="font-size: 1.3rem;">
                            ${formatCOP(subtotal)}
                        </span>
                        <a href="#!" class="btn-flat" style="padding: 0 10px; margin-top: 5px;" onclick="removeFromCart(${item.id})">
                            <i class="material-icons red-text">delete_outline</i>
                        </a>
                    </div>
                </li>
            `;
        });

        // Mostramos el formulario y habilitamos el botón si hay productos
        checkoutForm.style.display = 'block';
        btnConfirm.classList.remove('disabled');
    }

    cartContainer.innerHTML = htmlContent;
    totalContainer.textContent = formatCOP(grandTotal);
}

// NUEVO: Funciones para aumentar y disminuir la cantidad desde el modal
function increaseQuantity(dishId) {
    const item = cart.find(i => i.id === dishId);
    if (item) {
        item.quantity++; // Sumamos 1
        updateCartBadge(); // Actualiza el circulito rojo del menú superior
        renderCartModal(); // Re-dibuja el modal para actualizar el número y los precios
    }
}

function decreaseQuantity(dishId) {
    const item = cart.find(i => i.id === dishId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity--; // Restamos 1
            updateCartBadge();
            renderCartModal();
        } else {
            // Si la cantidad es 1 y le da al "menos", eliminamos el producto usando tu función existente
            removeFromCart(dishId);
        }
    }
}

// ================= INTEGRACIÓN CON WHATSAPP ACTUALIZADA ================= //

function sendOrderToWhatsApp() {
    // 1. Validar que el carrito no esté vacío
    if (cart.length === 0) return;

    // 2. Validar que se haya seleccionado un tipo de pedido
    if (currentOrderType === '') {
        M.toast({ html: 'Por favor, selecciona si es En local o Domicilio.', classes: 'red rounded' });
        return;
    }

    let message = `*¡Nuevo Pedido!* %0A%0A`;

    // 3. Lógica si es en el LOCAL
    if (currentOrderType === 'local') {
        const table = document.getElementById('local-table').value;
        const payment = document.getElementById('local-payment').value;
        const name = document.getElementById('local-name').value.trim();

        // Validamos que llenara todos los campos del local
        if (!table || !payment || name === '') {
            M.toast({ html: 'Por favor, completa todos los datos de tu mesa.', classes: 'red rounded' });
            return;
        }

        message += `*Tipo:*  Consumo en el Local%0A`;
        message += `*Cliente:* ${name}%0A`;
        message += `*Mesa:* ${table}%0A`;
        message += `*Método de pago:* ${payment}%0A%0A`;
    } 
    
    // 4. Lógica si es DOMICILIO
    else if (currentOrderType === 'domicilio') {
        const name = document.getElementById('domicilio-name').value.trim();
        const address = document.getElementById('domicilio-address').value.trim();
        const phone1 = document.getElementById('domicilio-phone1').value.trim();
        const phone2 = document.getElementById('domicilio-phone2').value.trim();
        const references = document.getElementById('domicilio-references').value.trim();

        // Validamos los campos obligatorios del domicilio
        if (name === '' || address === '' || phone1 === '') {
            M.toast({ html: 'Por favor, completa los datos obligatorios del domicilio.', classes: 'red rounded' });
            return;
        }

        message += `*Tipo:*  Domicilio%0A`;
        message += `*Cliente:* ${name}%0A`;
        message += `*Dirección:* ${address}%0A`;
        // Si hay celular 2, lo agrega, si no, solo pone el 1
        message += `*Celular:* ${phone1}${phone2 ? ' / ' + phone2 : ''}%0A`;
        // Si escribió referencias, las agrega
        if (references !== '') {
            message += `*Indicaciones:* ${references}%0A`;
        }
        message += `*Método de pago:* Transferencia (Único medio)%0A%0A`;
    }

    // 5. Agregar el detalle del carrito (Esto aplica para ambos casos)
    message += `*Detalle del pedido:*%0A`;
    let grandTotal = 0;

    cart.forEach(item => {
        const subtotal = item.priceNum * item.quantity;
        grandTotal += subtotal;

        message += `${item.quantity}x ${item.name} - $${subtotal.toLocaleString('es-CO')}%0A`;
        
        // Agregar la nota si existe
        if (item.note && item.note.trim() !== '') {
            message += `   *Nota:* _${item.note.trim()}_%0A`;
        }
    });

    message += `%0A*TOTAL A PAGAR:* $${grandTotal.toLocaleString('es-CO')}%0A%0A`;
    message += `¡Quedo atento a la confirmación de mi pedido!`;

    // 6. Configurar el número de teléfono
    const phoneNumber = "573002311877"; 

    // 7. Generar la URL y redireccionar
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');

    // 8. Opcional: Vaciar carrito y cerrar modal (El flujo ideal que definiste)
    cart = [];
    updateCartBadge();
    const modalInstance = M.Modal.getInstance(document.getElementById('cart-modal'));
    modalInstance.close();
    
    // Mensaje de éxito al usuario (Como tenías en el diagrama)
    M.toast({ html: 'En un momento nuestros asesores confirmarán tu pedido. ¡Gracias por tu compra!', classes: 'green rounded', displayLength: 5000 });
}

// RESERVAS

// ================= LÓGICA DEL FORMULARIO DE RESERVAS A WHATSAPP =================
const formReserva = document.getElementById('reservation-form');

if (formReserva) {
    formReserva.addEventListener('submit', function (e) {
        e.preventDefault(); // Evita que la página se recargue

        // 1. Obtener los valores del formulario
        const nombre = document.getElementById('res-name').value.trim();
        const celular = document.getElementById('res-phone').value.trim();
        const personas = document.getElementById('res-guests').value;
        const evento = document.getElementById('res-event').value;
        const fecha = document.getElementById('res-date').value;
        const hora = document.getElementById('res-time').value;

        // 2. Construir el mensaje con formato para WhatsApp (usando %0A para saltos de línea)
        let mensaje = `*¡Hola! Quiero hacer una reserva de mesa en Sabor Auténtico.* %0A%0A`;
        mensaje += `*Nombre:* ${nombre}%0A`;
        mensaje += `*Celular:* ${celular}%0A`;
        mensaje += `*Cantidad de personas:* ${personas}%0A`;
        mensaje += `*Tipo de evento:* ${evento}%0A`;
        mensaje += `*Fecha:* ${fecha}%0A`;
        mensaje += `*Hora:* ${hora}%0A%0A`;
        mensaje += `Quedo atento a la confirmación de la disponibilidad. ¡Gracias!`;

        // 3. Configurar el número de WhatsApp del restaurante (Código de país sin el '+')
        const numeroRestaurante = "573002311877"; // Cámbialo por tu número real

        // 4. Generar la URL y abrir en una nueva pestaña
        const whatsappUrl = `https://wa.me/${numeroRestaurante}?text=${mensaje}`;
        window.open(whatsappUrl, '_blank');

        // 5. Mostrar notificación de éxito en la interfaz
        M.toast({
            html: `<i class="material-icons left">check_circle</i> Redirigiendo a WhatsApp...`,
            classes: 'green darken-1 rounded',
            displayLength: 3000
        });

        // 6. Limpiar el formulario
        formReserva.reset();
    });
}


// ================= LÓGICA DEL BUSCADOR DE PRODUCTOS ================= //
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-menu');
    
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const menuContainer = document.getElementById('dynamic-menu-container');
            
            // Si el buscador está vacío, volvemos a renderizar la pestaña activa
            if (query === '') {
                const activeTab = document.querySelector('.tabs .active');
                const activeCategory = activeTab ? activeTab.textContent.trim() : 'Entradas';
                renderMenu(activeCategory);
                return;
            }

            // Filtramos en todo el arreglo menuData (por nombre o descripción)
            const filteredDishes = menuData.filter(dish => 
                dish.name.toLowerCase().includes(query) || 
                dish.description.toLowerCase().includes(query)
            );

            // Reiniciamos el scroll del carrusel
            menuContainer.scrollLeft = 0; 
            
            // Si no hay resultados
            if (filteredDishes.length === 0) {
                menuContainer.innerHTML = `
                    <div class="center-align" style="width: 100%; padding: 40px 20px;">
                        <i class="material-icons grey-text" style="font-size: 3rem;">sentiment_dissatisfied</i>
                        <h5 class="grey-text">No encontramos "${query}"</h5>
                        <p class="grey-text text-lighten-1">Intenta buscar con otra palabra.</p>
                    </div>`;
                return;
            }

            // Generamos el HTML de los resultados
            const htmlContent = filteredDishes.map(dish => `
                <div class="carousel-item"> 
                    <div class="card dish-card">
                        <div class="card-image">
                            <img src="${dish.image}" alt="${dish.name}">
                        </div>
                        <div class="card-content">
                            <span class="card-title truncate grey-text text-darken-4 font-weight-bold" title="${dish.name}"><b>${dish.name}</b></span>
                            <p class="grey-text">${dish.description}</p>
                            <div class="price-tag">
                                <span>${dish.price}</span>
                                <button class="btn-floating btn-small waves-effect waves-light bg-brand" onclick="addToCart(${dish.id})">
                                    <i class="material-icons">add</i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');

            // Inyectamos con una sutil transición
            menuContainer.style.opacity = 0;
            setTimeout(() => {
                menuContainer.innerHTML = htmlContent;
                menuContainer.style.opacity = 1;
                menuContainer.style.transition = 'opacity 0.4s ease-in';
            }, 150);
        });
    }
});

// ================= AUTO-CERRAR SIDENAV EN MÓVILES ================= //
document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleccionamos todos los enlaces (<a>) dentro del menú móvil
    const sidenavLinks = document.querySelectorAll('#mobile-demo a');
    const sidenavElement = document.getElementById('mobile-demo');

    if (sidenavLinks.length > 0 && sidenavElement) {
        sidenavLinks.forEach(link => {
            link.addEventListener('click', () => {
                // 2. Obtenemos la instancia del Sidenav de Materialize
                const instance = M.Sidenav.getInstance(sidenavElement);
                
                // 3. Ejecutamos el método close()
                if (instance) {
                    instance.close();
                }
            });
        });
    }
});

// NUEVO: Función para actualizar y guardar la nota en el estado del carrito
function updateItemNote(dishId, noteValue) {
    // Buscamos el producto en el carrito
    const item = cart.find(i => i.id === dishId);
    if (item) {
        // Le asignamos el valor de la nota que escribió el cliente
        item.note = noteValue;
    }
}



// NUEVO: Variable global para saber qué tipo de pedido se seleccionó
let currentOrderType = ''; 

// NUEVO: Función para alternar entre formularios con validación de monto mínimo
function toggleOrderType(tipo) {
    // 1. Obtener los elementos del DOM
    const formLocal = document.getElementById('form-local');
    const formDomicilio = document.getElementById('form-domicilio');
    const btnLocal = document.getElementById('btn-local');
    const btnDomicilio = document.getElementById('btn-domicilio');

    // 2. Reiniciar todo (Ocultar formularios y quitar color a los botones)
    formLocal.style.display = 'none';
    formDomicilio.style.display = 'none';
    btnLocal.classList.remove('btn-seleccionado');
    btnDomicilio.classList.remove('btn-seleccionado');

    // 3. Activar el formulario y el botón correspondiente
    let formActivo = null;

    if (tipo === 'local') {
        formLocal.style.display = 'block';
        btnLocal.classList.add('btn-seleccionado');
        formActivo = formLocal;
    } else if (tipo === 'domicilio') {
        formDomicilio.style.display = 'block';
        btnDomicilio.classList.add('btn-seleccionado');
        formActivo = formDomicilio;
    }

    // 4. Hacer el scroll suave hacia el formulario que acaba de aparecer
    if (formActivo) {
        /* Usamos un pequeño setTimeout porque al cambiar de 'display: none' a 'block', 
           el navegador necesita un milisegundo para renderizar la altura antes de hacer el scroll */
        setTimeout(() => {
            formActivo.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }, 100);
    }
}
