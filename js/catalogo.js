// Ventana con fotos, precio y tallas de cada producto.
// Edita data-fotos y data-especificaciones en el botón de cada producto.
const ficha = document.createElement('dialog');
ficha.className = 'ficha-producto';
ficha.setAttribute('aria-labelledby', 'ficha-titulo');
ficha.innerHTML = `<div class="ficha-barra"><strong>UNIQ GYM</strong><button type="button" class="ficha-cerrar" autofocus>✕ Cerrar</button></div>
<div class="ficha-contenido"><div class="ficha-fotos"></div><section class="ficha-info">
<h2 id="ficha-titulo"></h2><p class="ficha-precio"></p><h3>Especificaciones del producto</h3><p class="ficha-especificaciones"></p>
<h3>Tallas disponibles</h3><div class="ficha-tallas"></div></section></div>`;
document.body.append(ficha);
let desbordamientoAnterior = '';
function abrirFicha(boton) {
 const producto = boton.closest('.producto');
 const nombre = producto.querySelector('h2').textContent.trim();
 ficha.querySelector('h2').textContent = nombre;
 ficha.querySelector('.ficha-precio').textContent = producto.querySelector('.precio').textContent;
 ficha.querySelector('.ficha-especificaciones').textContent = boton.dataset.especificaciones || nombre;
 const fotos = (boton.dataset.fotos || producto.querySelector('img').getAttribute('src')).split(',').map(r => r.trim()).filter(Boolean);
 const contenedor = ficha.querySelector('.ficha-fotos');
 contenedor.replaceChildren();
 contenedor.classList.toggle('una-foto', fotos.length === 1);
 fotos.forEach((ruta, i) => {
  const img = document.createElement('img'); img.src = ruta; img.alt = nombre + ' — fotografía ' + (i + 1);
  if(i > 1) img.loading = 'lazy';
  contenedor.append(img);
 });
 const tallas = producto.querySelector('.tallas').textContent.replace(/^Tallas disponibles:\s*/i, '').replace(/\.\s*$/, '').trim();
 const contenedorTallas = ficha.querySelector('.ficha-tallas'); contenedorTallas.replaceChildren();
 tallas.split(',').forEach(talla => {const etiqueta = document.createElement('span');etiqueta.className='ficha-talla';etiqueta.textContent=talla.trim();contenedorTallas.append(etiqueta);});
 desbordamientoAnterior = document.body.style.overflow;
 document.body.style.overflow = 'hidden';
 ficha.showModal(); ficha.scrollTop = 0;
}
document.querySelectorAll('.abrir-foto').forEach(boton => boton.addEventListener('click', () => abrirFicha(boton)));
ficha.querySelector('.ficha-cerrar').addEventListener('click', () => ficha.close());
ficha.addEventListener('close', () => {document.body.style.overflow = desbordamientoAnterior;});
