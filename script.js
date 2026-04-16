// Arreglo actualizado con tus productos específicos
const productos = [
    { 
        id: 1, 
        nombre: "Chaqueta Varsity Vintage", 
        precio: 1100, 
        img: "https://images-cdn.ubuy.co.in/655711c9a449ab594b2bd7e7-men-39-s-varsity-jacket-harajuku.jpg" 
    },
    { 
        id: 2, 
        nombre: "Jeans Baggy Deslavado", 
        precio: 999, 
        img: "https://ropachidx.com/cdn/shop/products/IMG_1360.png?v=1680369607&width=1946" 
    },
    { 
        id: 3, 
        nombre: "Playera Oversized Skyline", 
        precio: 450, 
        img: "https://nocturnadc.com/cdn/shop/files/Most_wanted_mockup.png?v=1772390113&width=1946" 
    },
    { 
        id: 4, 
        nombre: "Asics Urbanos", 
        precio: 1850, 
        img: "https://www.corredorpromedio.com/wp-content/uploads/2025/08/asics_retro_arg25.jpg" 
    }
];

const contenedor = document.getElementById('contenedor-productos');

// Función para mostrar productos (esta se mantiene igual)
function cargarProductos() {
    contenedor.innerHTML = ""; // Limpiamos por si acaso
    productos.forEach(prod => {
        const div = document.createElement('div');
        // Responsividad: 1 col móvil, 2 col tablet, 4 col desktop
        div.classList.add('col-12', 'col-md-6', 'col-lg-3');
        
        div.innerHTML = `
            <div class="card h-100">
                <img src="${prod.img}" class="card-img p-3" alt="${prod.nombre}" style="object-fit: contain; height: 250px;">
                <div class="card-body text-center">
                    <h5 class="card-title text-uppercase" style="font-size: 0.9rem;">${prod.nombre}</h5>
                    <p class="card-text fw-bold">$${prod.precio} MXN</p>
                    <button class="btn btn-dark btn-sm w-100">Añadir al carrito</button>
                </div>
            </div>
        `;
        contenedor.appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', cargarProductos);


