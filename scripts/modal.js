document.addEventListener('DOMContentLoaded', function () {
  const modal = document.getElementById('modal');
  const modalData = document.getElementById('modal-data');
  const closeBtn = document.querySelector('.modal .close');

  // Listener para cada botón "Ver más"
  document.querySelectorAll('.open-modal').forEach(function (button) {
    button.addEventListener('click', function () {
      // Obtén el identificador del proyecto del botón
      let projectId = this.getAttribute('data-project');

      // Busca el contenedor .proyecto que contiene ese data-project
      let projectContainer = document.querySelector(`.proyecto[data-project="${projectId}"]`);

      if (projectContainer) {
        let projectDetails = projectContainer.querySelector('.project-details');
        if (projectDetails) {
          // Inyecta el contenido del proyecto en el modal.
          modalData.innerHTML = projectDetails.innerHTML;
          modal.style.display = 'flex';
        } else {
          console.error('No se encontró el contenedor .project-details para el proyecto', projectId);
        }
      } else {
        console.error('No se encontró el contenedor .proyecto con data-project', projectId);
      }
    });
  });

  // Cierra el modal al hacer clic en la X o fuera del contenido
  closeBtn.addEventListener('click', function () {
    modal.style.display = 'none';
  });
  window.addEventListener('click', function (event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });
});
