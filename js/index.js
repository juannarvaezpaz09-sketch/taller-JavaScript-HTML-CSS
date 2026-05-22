let usuario="Juan";
let productoComprado=0;
const DESCUENTO=0.2;
let precioDescuento;
const PRODUCTOS=[{
    producto:"Pantalón",
    precio:100,
    talla:"m",
    imagen:"pantalon.jpg",
    marca:"nike"
  },{
    producto:"Gorra",
    precio:50,
    talla:"s",
    imagen:"gorra.jpg",
    marca:"adidas"
  },{
    producto:"camiseta",
    precio:70,
    talla:"xL",
    imagen:"camiseta.jpg",
    marca:"puma"
  },{
    producto:"medias",
    precio:20,
    talla:"s",
    imagen:"medias.jpg",
    marca:"nike"
  },{
    producto:"zapatos",
    precio:60,
    talla:"X",
    imagen:"zapatos.jpg",
    marca:"adidas"
  }

];

function mostrarProducto() {
  const producto = PRODUCTOS[productoComprado];
  const precioConDescuento = producto.precio * (1 - DESCUENTO);
  
  document.body.innerHTML = `
    <h1>${usuario}</h1>
    <section class="caja">
      <div>${producto.producto}</div>
      <div>Precio original: ${producto.precio.toFixed(2)} €</div>
      <div>Precio con descuento del 20%: ${precioConDescuento.toFixed(2)} €</div>
      <div>Talla: ${producto.talla}</div>
      <div>Marca: ${producto.marca}</div>
      <img src="img/${producto.imagen}" alt="${producto.producto}">
    </section>
    <button id="siguiente">Siguiente Producto</button>
  `;
  
  document.getElementById("siguiente").addEventListener("click", () => {
    productoComprado = (productoComprado + 1) % PRODUCTOS.length;
    mostrarProducto();
  });
}

mostrarProducto();
