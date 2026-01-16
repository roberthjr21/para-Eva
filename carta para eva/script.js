document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        document.querySelector('h1').textContent = '¡Cargado!';
        document.querySelector('p').textContent = 'La página se ha cargado exitosamente.';
        document.querySelector('.spinner').style.display = 'none';
    }, 3000); // Simula 3 segundos de carga
});