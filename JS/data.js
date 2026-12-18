document.addEventListener('DOMContentLoaded', async function () {
    if (window.M) M.AutoInit()

    const gondola = document.querySelector('#gondolaJugueteria, #gondolaFarmacia')
    if (!gondola) return

    const tipo = gondola.id === 'gondolaJugueteria' ? 'Juguete' : 'Medicamento'
    const estado = document.createElement('p')
    estado.setAttribute('role', 'status')
    estado.textContent = 'Cargando productos…'
    gondola.append(estado)

    let productos
    try {
        const respuesta = await fetch('./JS/objeto.json')
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
        const { response } = await respuesta.json()
        if (!Array.isArray(response)) throw new Error('Catálogo inválido')
        productos = response.filter(articulo => articulo.tipo === tipo)
        if (!productos.every(productoValido)) throw new Error('Producto incompleto')
    } catch {
        estado.textContent = 'No pudimos cargar el catálogo. Recargá la página para volver a intentarlo.'
        return
    }

    if (!productos.length) {
        estado.textContent = 'No hay productos en esta categoría.'
        return
    }
    estado.remove()
    productos.forEach(articulo => gondola.append(crearTarjeta(articulo)))
})

function productoValido({ nombre, descripcion, precio, stock }) {
    return typeof nombre === 'string' && nombre.trim() &&
        typeof descripcion === 'string' && descripcion.trim() &&
        Number.isFinite(precio) && Number.isInteger(stock)
}

function crearTarjeta(articulo) {
    const tarjeta = document.createElement('article')
    tarjeta.className = 'card'
    const imagen = document.createElement('div')
    imagen.className = 'card-image'
    const img = document.createElement('img')
    // Las fotos del catálogo original dependían de servidores externos.
    const esJuguete = articulo.tipo === 'Juguete'
    img.alt = esJuguete ? 'Juguetería: cachorro jugando' : 'Farmacia: perro y gato con estetoscopio'
    img.addEventListener('error', () => imagen.remove())
    img.src = esJuguete ? './assets/HappyPets/JuguetePerrito.webp' : './assets/AnimalCare/CuidadoAnimal.png'
    imagen.append(img)

    const contenido = document.createElement('div')
    contenido.className = 'card-content'
    const titulo = document.createElement('h2')
    titulo.className = 'card-title'
    titulo.textContent = articulo.nombre
    const precio = document.createElement('p')
    precio.textContent = `Precio: $${articulo.precio}`
    const stock = document.createElement('p')
    stock.textContent = `Stock: ${articulo.stock}`
    if (articulo.stock <= 5) stock.className = 'stock-bajo'

    const detalle = document.createElement('details')
    const resumen = document.createElement('summary')
    resumen.textContent = 'Descripción'
    const descripcion = document.createElement('p')
    descripcion.textContent = articulo.descripcion
    detalle.append(resumen, descripcion)
    contenido.append(titulo, precio, stock, detalle)
    tarjeta.append(imagen, contenido)
    return tarjeta
}

function validation() {
    const text = 'Este formulario es una demostración. No se envió ningún mensaje.'
    if (typeof swal === 'function') {
        swal({ title: 'Contacto de prueba', text, icon: 'info' })
    } else {
        window.alert(text)
    }
}
