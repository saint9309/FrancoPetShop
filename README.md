# Franco’s Pet Shop

[Ver la demo](https://saint9309.github.io/FrancoPetShop/)

Explorá 8 juguetes y 7 medicamentos para mascotas. Cada ficha muestra el precio y el stock. Abrí **Descripción** para ver los detalles. Es una demo: no toma pedidos ni procesa pagos reales.

El sitio usa HTML, CSS, JavaScript y Materialize. Los productos se leen de [JS/objeto.json](JS/objeto.json), sin una API externa. Las fotos son ilustrativas de cada categoría. Los estilos de Materialize, las fuentes y el mapa requieren conexión.

## Probalo en tu computadora

1. Desde la raíz del proyecto, iniciá un servidor local con Python 3:

   ```sh
   python -m http.server 8000 --bind 127.0.0.1
   ```

2. Abrí [la página de inicio](http://127.0.0.1:8000/) y elegí **Juguetería** o **Farmacia**. Si abrís el HTML con doble clic, el navegador puede bloquear la carga del catálogo.
