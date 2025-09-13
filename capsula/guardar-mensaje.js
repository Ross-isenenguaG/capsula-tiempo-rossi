function mostrarMensaje() {
  const mensajeGuardado = localStorage.getItem('mensajeFuturo');
  if (mensajeGuardado) {
    document.getElementById('mensajeGuardado').innerHTML = mensajeGuardado;
  }
}

mostrarMensaje();

document.getElementById('mensajeFuturo').addEventListener('submit', function(e){
  e.preventDefault();
  const nombre = document.getElementById('nombre').value || "Rosi";
  const mensaje = document.getElementById('mensaje').value;

  const contenido = '<h3>Mensaje guardado para tu yo del futuro, ${nombre}:</h3><p>${mensaje}</p>';
  localStorage.setItem('mensajeFuturo', contenido);
  mostrarMensaje();
  this.reset();
});
