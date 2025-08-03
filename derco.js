
        // Datos de productos (50 productos)
        const products = {    
            1: { id: 1, name: "argollas Arracadas", price: 3.50, image: "venta/argollas_arracadas_de_cristales2.jpg",  additionalImages: [ // Imágenes adicionales
        "venta/collar_coquette1.jpg",
        "venta/collar_coquette3.jpg",
        "venta/collar_coquette2.jpg"
    ],description: "argollas Arracadas de cristales." },

    

            2: { id: 2, name: "Aritos de fresa", price: 2.75, image: "venta/Aritos_enchapados_de_fresa.jpg",  additionalImages: [ // Imágenes adicionales
        "venta/cristales1.jpg",
      

    ], description: "Aritos de fresa enchapados." },
            3: { id: 3, name: "colgantes para telefonos", price: .00, image: "venta/charm_flores1.jpg", description: "flores de personalisada." },
            4: { id: 4, name: "colar de serpiente", price: .00, image: "venta/collar_con_serpiente2.jpg", description: "collares de serpiente." },
            5: { id: 5, name: " pulseras de corazon", price: .00, image: "venta/collar_corazones_compartidos1.jpg", description: "pulseras para parejas ." },
            6: { id: 6, name: "collares de arañoso", price: .00, image: "venta/collar_de_araña.jpg", description: " collar de arraña." },
            7: { id: 7, name: "collar blanco y negro", price: .00, image: "venta/collar_blanco_y_negro1.jpg", description: "collar blanco y negro." },
            8: { id: 8, name: "colalres de rosas", price: .00, image: "venta/collar_con_rosa1.jpg", description: "collares de rosas para evetos  regalos ." },
            9: { id: 9, name: "", price: .00, image: "venta/.jpg", description: "." },
            10: { id: 10, name: "", price: .00, image: "venta/.jpg", description: "." },
            11: { id: 11, name: "pullseras con stilo coquette", price: 2.00, image: "venta/collar_coquette1.jpg", description: "pulseraas personalidas." },
            12: { id: 12, name: "orquidas negra y morada", price: 8.00, image: "venta/orquidea_negra_y_morada2.jpg", description: "orquidea negra y morada." },
            13: { id: 13, name: "", price: .00, image: "venta/orquidea_Verde1.jpg", description: "." },
            14: { id: 14, name: "orquidea negra", price: 800, image: "venta/orquidea_negra_y_morada1.jpg", description: "orquidia negra con cadena artesanal." },
            15: { id: 15, name: "", price: .00, image: "venta/collar_de_cereza1.jpg", description: "." },
            16: { id: 16, name: "collar de conchita", price: 3.50, image: "venta/collar_de_gonchita.jpg", description: "collares de conchitas ." },
            17: { id: 17, name: "", price: .00, image: "venta/collar_de_libelula1.jpg", description: "." },
            18: { id: 18, name: "", price: .00, image: "venta/collar_de_perlas_trensado.jpg", description: "." },
            19: { id: 19, name: "colaares de perlas   ", price: 3.50, image: "venta/collar_de_perlas1.jpg", description: "." },
            20: { id: 20, name: "s", price: 45.00, image: "venta/collar_de_tulipan.jpg", description: "." },
            21: { id: 21, name: "Collar de Nombre Personalizado", price: 65.00, image: "venta/collar_esposas_de_acero.jpg", description: "." },
            22: { id: 22, name: "Anillo de Rubí y Diamantes", price: 240.00, image: "venta/collar_hello_kitty.jpg", description: "." },
            23: { id: 23, name: "collares de luna vintage", price: 2.75, image: "venta/collar_luna_vintage.jpg", description: "Pulsera estilo Pandora con charm incluido. Plata esterlina." },
            24: { id: 24, name: "Aritos de Bola Minimalistas", price: 30.00, image: "venta/venta/collar_piedra_picada2.jpg.jpg", description: "Aritos de bola minimalistas en plata. Diámetro 6mm." },
            25: { id: 25, name: "Collar de Perlas Barrocas", price: 75.00, image: "venta/collar_tulipan_trensado1.jpg", description: "Collar con perlas barrocas naturales. Longitud 40cm." },
            26: { id: 26, name: "Anillo de Eternidad Media Luna", price: 320.00, image: "venta/collar_tulipan.jpg", description: "Anillo de eternidad en forma de media luna con diamantes." },
            27: { id: 27, name: "Pulsera de Cristales de Swarovski", price: 110.00, image: "venta/collar_tulipan.jpg", description: "Pulsera elegante con cristales Swarovski. Cierre de plata." },
            28: { id: 28, name: "Aritos de Mariposa", price: 5.00, image: "venta/conjunto_campanita1.jpg", description: "conjunto  flor de campanita." },
            29: { id: 29, name: "Collar de Cruz de Plata", price: 55.00, image: "venta/conjunto_flores_campanita2.jpg", description: "Collar con cruz de plata esterlina. Cadena de 45cm incluida." },
            30: { id: 30, name: "Anillo de Sello Clásico", price: 130.00, image: "venta/conjunto_fresa.jpg", description: "Anillo de sello en oro amarillo con superficie lisa para grabado." },
            31: { id: 31, name: "Pulsera de Nudos Marineros", price: 60.00, image: "venta/conjunto_tulipan.jpg", description: "Pulsera de cuerda con nudos marineros y detalles de plata." },
            32: { id: 32, name: "Aritos de Constelación", price: 6.0, image: "venta/estrellas_compartidas.jpg", description: "Aritos con diseño de constelaciones. Plata esterlina." },
            33: { id: 33, name: "Collar de Árbol de la Vida", price: 70.00, image: "venta/flor_hawaiana1.jpg", description: "Collar con dije de árbol de la vida en plata. Cadena de 50cm." },
            34: { id: 34, name: "Anillo de Amatista Ovalada", price: 95.00, image: "venta/orquidea_con_cadena_de_acero1.jpg", description: "Anillo en plata con amatista ovalada natural de 8x6mm." },
            35: { id: 35, name: "Pulsera de Cadena Cubana", price: 85.00, image: "venta/orquidea_negra1.jpg", description: "Pulsera de cadena cubana en oro amarillo de 14k. Ajustable." },
            36: { id: 36, name: "Aritos de Lágrima", price: 65.00, image: "venta/perlas_con_flores2.jpg", description: "Aritos colgantes en forma de lágrima. Plata bañada en rodio." },
            37: { id: 37, name: "Collar de Corazón Infinito", price: 80.00, image: "venta/perlas_trensadas_de_flores1.jpg", description: "Collar con diseño de corazón e infinito en plata. 45cm." },
            38: { id: 38, name: "Anillo de Tres Piedras", price: 210.00, image: "venta/pulcera_calaveras.jpg", description: "Anillo en oro rosa con tres piedras (diamante, rubí, zafiro)." },
            39: { id: 39, name: "Pulsera de Cuarzo Rosa", price: 45.00, image: "venta/pulcera_estrella_trensadas1.jpg", description: "Pulsera con cuentas de cuarzo rosa natural. Cierre de plata." },
            40: { id: 40, name: "Aritos de Hélice Modernos", price: 55.00, image: "venta/pulcera_rosa.jpg", description: "Aritos con diseño de hélice moderna. Plata esterlina." },
            41: { id: 41, name: "Collar de Perla Barroca Dorada", price: 90.00, image: "venta/pulcera_trensada1.jpg", description: "Collar con perla barroca dorada natural. Cadena de 40cm." },
            42: { id: 42, name: "Anillo de Ópalo de Fuego", price: 125.00, image: "venta/pulceras_compartidas2.jpg", description: "Anillo en plata con ópalo de fuego mexicano de 8mm." },
            43: { id: 43, name: "Pulsera de Esmeraldas y Diamantes", price: 350.00, image: "venta/pulceras_corazon2.jpg", description: "Pulsera en oro blanco con esmeraldas y diamantes alternados." },
            44: { id: 44, name: "Aritos de Pluma Elegante", price: 60.00, image: "venta/pulceras_de_cereza.jpg", description: "Aritos colgantes con diseño de pluma. Plata bañada en oro." },
            45: { id: 45, name: "Collar de Medalla Religiosa", price: 50.00, image: "venta/tulipanes_compartidos1.jpg", description: "Collar con medalla religiosa en plata. Varios santos disponibles." },
            46: { id: 46, name: "Anillo de Granate Ovalado", price: 110.00, image: "venta/.jpg", description: "Anillo en oro amarillo con granate ovalado de 6x4mm." },
            47: { id: 47, name: "Pulsera de Coral Rojo", price: 75.00, image: "venta/.jpg", description: "Pulsera con cuentas de coral rojo natural. Cierre de oro." },
            48: { id: 48, name: "Aritos de Estrella Fugaz", price: 45.00, image: "venta/.jpg", description: "Aritos colgantes con diseño de estrella fugaz. Plata." },
            49: { id: 49, name: "Collar de Llave Antigua", price: 65.00, image: "venta/.jpg", description: "Collar con dije de llave antigua en plata. Cadena de 50cm." },
            50: { id: 50, name: "Anillo de Topacio Azul", price: 140.00, image: "venta/.jpg", description: "Anillo en plata con topacio azul natural de 7mm. Tallado cojín." }
            
        };



        
        
        
        // Carrito
        let cart = [];
        let currentProductId = null;
        
        // Elementos del DOM
        const productList = document.getElementById('product-list');
        const productDetail = document.getElementById('product-detail');
        const cartModal = document.getElementById('cart-modal');
        const overlay = document.getElementById('overlay');
        const openCartBtn = document.getElementById('open-cart');
        const closeCartBtn = document.getElementById('close-cart');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const cartCount = document.getElementById('cart-count');
        const backBtn = document.getElementById('back-btn');
        const checkoutBtn = document.getElementById('checkout-btn');
        const relatedProductsContainer = document.getElementById('related-products');
        
        // Generar productos en la página
        function renderProducts() {
            productList.innerHTML = '';
            
            for (const id in products) {
                const product = products[id];
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.setAttribute('data-id', product.id);
                
                productCard.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <div class="product-actions">
                            <button class="add-to-cart">Añadir al carrito</button>
                            <button class="view-details">Ver más</button>
                        </div>
                    </div>
                `;
                
                productList.appendChild(productCard);
            }
        }
        
        // Mostrar detalle del producto//
        function showProductDetail(productId) {
            const product = products[productId];
            currentProductId = productId;
            
            document.getElementById('detail-title').textContent = product.name;
            document.getElementById('detail-price').textContent = `$${product.price.toFixed(2)}`;
            document.getElementById('detail-description').textContent = product.description;
            document.getElementById('detail-main-img').src = product.image;
            document.getElementById('detail-main-img').alt = product.name;//




            
            
            // Configurar el botón "Añadir al carrito" en la página de detalle
            const addToCartDetailBtn = document.getElementById('add-to-cart-detail');
            addToCartDetailBtn.onclick = () => {
                const quantity = parseInt(document.getElementById('quantity').value);
                addToCart(productId, quantity);
            };
            
            // Mostrar productos relacionados
            showRelatedProducts(productId);
            
            // Mostrar la página de detalle y ocultar la lista
            productList.style.display = 'none';
            productDetail.style.display = 'block';
        }
        
        // Mostrar productos relacionados
        function showRelatedProducts(currentProductId) {
            relatedProductsContainer.innerHTML = '';
            
            // Obtener 4 productos aleatorios (excluyendo el actual)
            const relatedProducts = Object.values(products)
                .filter(product => product.id != currentProductId)
                .sort(() => 0.5 - Math.random())
                .slice(0, 4);
            
            relatedProducts.forEach(product => {
                const productElement = document.createElement('a');
                productElement.href = '#';
                productElement.className = 'item';
                productElement.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <h2>${product.name}</h2>
                    <div class="price">$${product.price.toFixed(2)}</div>
                `;
                
                productElement.addEventListener('click', (e) => {
                    e.preventDefault();
                    showProductDetail(product.id);
                });
                
                relatedProductsContainer.appendChild(productElement);
            });
        }
        
        // Volver a la lista de productos
        backBtn.addEventListener('click', () => {
            productDetail.style.display = 'none';
            productList.style.display = 'grid';
        });
        
        // Añadir producto al carrito
        function addToCart(productId, quantity) {
            const product = products[productId];
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    id: productId,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity
                });
            }
            
            updateCart();
            
            // Mostrar notificación
            const notification = document.createElement('div');
            notification.style.position = 'fixed';
            notification.style.bottom = '20px';
            notification.style.left = '50%';
            notification.style.transform = 'translateX(-50%)';
            notification.style.backgroundColor = '#2ecc71';
            notification.style.color = 'white';
            notification.style.padding = '10px 20px';
            notification.style.borderRadius = '4px';
            notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
            notification.style.zIndex = '1000';
            notification.style.animation = 'fadeIn 0.3s, fadeOut 0.3s 2s forwards';
            notification.textContent = `Se añadió ${quantity} ${product.name} al carrito`;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 2500);
        }
        
        // Actualizar el carrito
        function updateCart() {
            cartItemsContainer.innerHTML = '';
            let total = 0;
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<div class="empty-cart">Tu carrito está vacío</div>';
            } else {
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    total += itemTotal;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)} c/u</div>
                            <div class="cart-item-actions">
                                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                <span class="cart-item-quantity">${item.quantity}</span>
                                <button class="quantity-btn plus" data-id="${item.id}">+</button>
                            </div>
                            <button class="remove-item" data-id="${item.id}">Eliminar</button>
                        </div>
                    `;
                    
                    cartItemsContainer.appendChild(cartItem);
                });
            }
            
            // Actualizar total y contador
            cartTotal.textContent = `$${total.toFixed(2)}`;
            cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            // Agregar eventos a los botones de eliminar y cantidad
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    removeFromCart(productId);
                });
            });
            
            document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    updateQuantity(productId, -1);
                });
            });
            
            document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    updateQuantity(productId, 1);
                });
            });
        }
        
        // Eliminar producto del carrito
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }
        
        // Actualizar cantidad de producto
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCart();
                }
            }
        }
        
        // Eventos de los productos
        productList.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            const addToCartBtn = e.target.closest('.add-to-cart');
            const viewDetailsBtn = e.target.closest('.view-details');
            
            if (addToCartBtn) {
                e.preventDefault();
                const productId = parseInt(productCard.getAttribute('data-id'));
                addToCart(productId, 1);
                return;
            }
            
            if (viewDetailsBtn) {
                e.preventDefault();
                const productId = parseInt(productCard.getAttribute('data-id'));
                showProductDetail(productId);
                return;
            }
            
            if (productCard && !addToCartBtn && !viewDetailsBtn) {
                e.preventDefault();
                const productId = parseInt(productCard.getAttribute('data-id'));
                showProductDetail(productId);
            }
        });
        
        // Abrir carrito
        openCartBtn.addEventListener('click', () => {
            cartModal.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        // Cerrar carrito
        closeCartBtn.addEventListener('click', closeCart);
        overlay.addEventListener('click', closeCart);
        
        function closeCart() {
            cartModal.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Proceder al pago
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }
            
            // Aquí iría la lógica para redirigir a la página de pago
            alert(`Redirigiendo al pago. Total: $${cartTotal.textContent}`);
            console.log('Productos en el carrito:', cart);
            
            // En una implementación real:
            // 1. Guardar el carrito en sessionStorage/localStorage
            // 2. Redirigir a checkout.html o similar
        });
        
        // Eventos para los selectores de color
        document.querySelectorAll('.color-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const color = e.target.getAttribute('data-color');
                alert(`Color seleccionado: ${color}`);
                // Aquí podrías actualizar la imagen del producto según el color
            });
        });
        
        // Inicializar la página
        document.addEventListener('DOMContentLoaded', () => {
            renderProducts();
            updateCart();
            
            // Agregar animación al botón de WhatsApp
            setTimeout(() => {
                const whatsappBtn = document.querySelector('.whatsapp-btn');
                whatsappBtn.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    whatsappBtn.style.transform = '';
                }, 300);
            }, 1000);
        });





 document.addEventListener('DOMContentLoaded', function() {
        const loadingBar = document.getElementById('loadingBar');
        const loadingPercentage = document.getElementById('loadingPercentage');
        const loadingStatus = document.getElementById('loadingStatus');
        const intro = document.getElementById('intro');
        const contenido = document.getElementById('contenido');
        
        let progress = 0;
        const statusMessages = [
            "Inicializando sistema...",
            "Cargando recursos...",
            "Preparando contenido...",
            "Optimizando experiencia...",
            "Finalizando...",
            "¡Listo!"
        ];
        
        const interval = setInterval(() => {
            // Incremento de progreso
            progress += Math.random() * 5 + 1;
            if (progress > 100) progress = 100;
            
            // Actualizar elementos visuales
            loadingBar.style.width = `${progress}%`;
            loadingPercentage.textContent = `${Math.floor(progress)}%`;
            
            // Cambiar mensaje de estado según progreso
            if (progress < 20) {
                loadingStatus.textContent = statusMessages[0];
            } else if (progress < 40) {
                loadingStatus.textContent = statusMessages[1];
            } else if (progress < 60) {
                loadingStatus.textContent = statusMessages[2];
            } else if (progress < 80) {
                loadingStatus.textContent = statusMessages[3];
            } else if (progress < 100) {
                loadingStatus.textContent = statusMessages[4];
            } else {
                loadingStatus.textContent = statusMessages[5];
            }
            
            // Completado
            if (progress >= 100) {
                clearInterval(interval);
                
                // Animación de salida
                setTimeout(() => {
                    intro.style.opacity = '0';
                    
                    setTimeout(() => {
                        intro.style.display = 'none';
                        
                        // Mostrar contenido con animación
                        contenido.style.animation = 'fadeInUp 1s ease-out forwards';
                    }, 800);
                }, 800);
            }
        }, 100);
    });








    
    //producot que sobraron el principal html scrit
     40: { id: 40, name: "", price: 55.00, image: "venta/.jpg", description: "." },
            41: { id: 41, name: "", price: 90.00, image: "venta/.jpg", description: "." },
            42: { id: 42, name: "", price: 125.00, image: "venta/.jpg", description: "." },
            43: { id: 43, name: "", price: 350.00, image: "venta/.jpg", description: "." },
            44: { id: 44, name: "", price: 60.00, image: "venta/.jpg", description: "." },
            45: { id: 45, name: "", price: 50.00, image: "venta/.jpg", description: "s." },
            46: { id: 46, name: "", price: 110.00, image: "venta/.jpg", description: "." },
            47: { id: 47, name: "", price: 75.00, image: "venta/.jpg", description: "." },
            48: { id: 48, name: "", price: 45.00, image: "venta/.jpg", description: "." },
            49: { id: 49, name: "", price: 65.00, image: "venta/.jpg", description: "." },
            50: { id: 50, name: "", price: 140.00, image: "venta/.jpg", description: "." }