// main.js

// 1. BASE DE DATOS (Simulada en una lista)
// Aquí tú o tu cliente pueden agregar más productos fácilmente
const productos = [
    {
        nombre: "Nike Air Max",
        precio: 120,
        imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        nombre: "Camiseta Adidas",
        precio: 45,
        imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        nombre: "Shorts Puma",
        precio: 30,
        imagen: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500"
    },
    {
        nombre: "Gorra Under Armour",
        precio: 25,
        imagen: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500"
    }
];

// 2. LÓGICA PARA DIBUJAR LOS PRODUCTOS EN LA PANTALLA
const contenedor = document.getElementById('contenedor-productos');

productos.forEach(producto => {
    // Creamos el HTML de cada tarjeta
    const tarjeta = document.createElement('div');
    tarjeta.classList.add('producto-card');

    tarjeta.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p class="precio">$${producto.precio}</p>
        <button class="btn-comprar" onclick="enviarWhatsApp('${producto.nombre}', ${producto.precio})">
            <i class="fab fa-whatsapp"></i> Comprar
        </button>
    `;

    // Lo agregamos al sitio
    contenedor.appendChild(tarjeta);
});

// 3. FUNCIÓN DE WHATSAPP
function enviarWhatsApp(nombre, precio) {
    const telefono = "5491112345678"; // CAMBIA ESTO POR EL NUMERO DEL CLIENTE
    const mensaje = `Hola, quiero comprar ${nombre} por $${precio}.`;
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    
    window.open(url, '_blank');
    
    // Aumentar contador (efecto visual)
    let contador = document.getElementById('contador-carrito');
    contador.innerText = parseInt(contador.innerText) + 1;
}

// 4. EFECTO SCROLL SUAVE
function scrollear() {
    document.getElementById('catalogo').scrollIntoView({behavior: "smooth"});
}