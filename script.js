class Producto {
    constructor({id, nombre, precio, categoria, descripcion, imagen}) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.descripcion = descripcion;
        this.imagen = imagen;
    }

    mostrarInfo = () => {
        return `${this.nombre} - $${this.precio} (${this.categoria})`;
    }
}

const productosContainer = document.getElementById('productos-container');
const carrito = document.getElementById('carrito');
const totalDOM = document.getElementById('total');
let carritoCompras = [];

// Función para truncar texto
const truncarTexto = (texto, maxLength = 100) => {
    return texto.length > maxLength ? texto.slice(0, maxLength) + '...' : texto;
}

// Mostrar productos
const mostrarProductos = (productos) => {
    productosContainer.innerHTML = '';
    productos.forEach(producto => {
        const div = document.createElement('div');
        div.classList.add('producto');
        div.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${truncarTexto(producto.descripcion, 80)}</p>
            <p>Precio: $${producto.precio}</p>
            <button id="agregar-${producto.id}">Agregar al carrito</button>
        `;
        productosContainer.appendChild(div);

        document.getElementById(`agregar-${producto.id}`).addEventListener('click', () => {
            carritoCompras.push(producto);
            actualizarCarrito();
        });
    });
}

// Actualizar carrito con botón eliminar a la izquierda y alineación arriba
const actualizarCarrito = () => {
    carrito.innerHTML = '';
    let total = 0;
    
    carritoCompras.forEach((prod, index) => {
        const { nombre, precio } = prod;

        const li = document.createElement('li');
        li.style.display = 'flex';
        li.style.alignItems = 'flex-start'; // alineación arriba
        li.style.justifyContent = 'space-between';
        li.style.gap = '10px';

        // Botón eliminar a la izquierda
        const eliminarBtn = document.createElement('button');
        eliminarBtn.textContent = '✖';
        eliminarBtn.classList.add('eliminar');
        eliminarBtn.dataset.index = index;

        // Descripción
        const descripcionSpan = document.createElement('span');
        descripcionSpan.textContent = nombre;
        descripcionSpan.style.flex = '1';

        // Precio
        const precioSpan = document.createElement('span');
        precioSpan.textContent = `$${precio}`;

        // Agregar elementos al li
        li.appendChild(eliminarBtn);
        li.appendChild(descripcionSpan);
        li.appendChild(precioSpan);

        carrito.appendChild(li);
        total += precio;
    });

    totalDOM.textContent = `Total: $${total.toFixed(2)}`;

    // Eventos para eliminar
    document.querySelectorAll('.eliminar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.target.dataset.index;
            carritoCompras.splice(idx, 1);
            actualizarCarrito();
        });
    });
}

// Obtener productos desde API externa
const obtenerProductos = async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Error al obtener productos');
        const data = await response.json();

        const productos = data.map(item => new Producto({
            id: item.id,
            nombre: item.title,
            precio: item.price,
            categoria: item.category,
            descripcion: item.description,
            imagen: item.image
        }));

        mostrarProductos(productos);

    } catch (error) {
        productosContainer.innerHTML = `<p>Error cargando productos: ${error.message}</p>`;
        console.error(error);
    }
}

obtenerProductos();
