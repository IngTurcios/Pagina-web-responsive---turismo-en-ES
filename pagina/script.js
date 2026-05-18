document.addEventListener('DOMContentLoaded', () => {

    // 1. Desplazamiento suave al hacer clic en el botón del Hero
    const btnExplorar = document.getElementById('btn-explorar');
    btnExplorar.addEventListener('click', () => {
        document.getElementById('galeria').scrollIntoView({ behavior: 'smooth' });
    });

    // 2. Lógica del Modal Interactivo para las tarjetas
    const modal = document.getElementById('modal-destino');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDescripcion = document.getElementById('modal-descripcion');
    const btnCerrar = document.querySelector('.close-btn');
    const tarjetas = document.querySelectorAll('.tarjeta');

    // Abrir modal al hacer clic en una tarjeta
    tarjetas.forEach(tarjeta => {
        tarjeta.addEventListener('click', () => {
            const lugar = tarjeta.getAttribute('data-lugar');
            const descripcion = tarjeta.getAttribute('data-desc');

            // Inyectar datos en el modal
            modalTitulo.textContent = lugar;
            modalDescripcion.textContent = descripcion;

            // Mostrar el modal usando flex para centrarlo
            modal.style.display = 'flex';
        });
    });

    // Cerrar modal al hacer clic en la (X)
    btnCerrar.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Cerrar modal si el usuario hace clic fuera de la caja blanca
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});