// Abre el buscador y filtra las categorías por su nombre.
const boton = document.querySelector('.boton-buscar');
const panel = document.querySelector('#busqueda');
const campo = document.querySelector('#buscar');

boton.addEventListener('click', () => {
  panel.hidden = !panel.hidden;
  boton.setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) campo.focus();
});

campo.addEventListener('input', () => {
  const texto = campo.value.trim().toLocaleLowerCase('es');
  let visibles = 0;

  document.querySelectorAll('.categoria').forEach(categoria => {
    categoria.hidden = !categoria.querySelector('h2')
      .textContent.toLocaleLowerCase('es').includes(texto);

    if (!categoria.hidden) visibles++;
  });

  document.querySelector('#sin-resultados').hidden = visibles > 0;
});
