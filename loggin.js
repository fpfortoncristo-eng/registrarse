document.getElementById('formLogin').addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const mensajeError = document.getElementById('mensajeError');

    try {
        const respuesta = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
            // Si el login es correcto, verificamos el rol para redirigir
            if (resultado.rol === 'administrador') {
                // Si es admin, va a su panel especial
                window.location.href = 'administrador.html';
            } else {
                // Si es usuario normal, va a la página de PanxoYa (peya.html)
                window.location.href = 'peya.html';
            }
        } else {
            // Si los datos son incorrectos, mostramos el mensaje de error
            mensajeError.innerText = resultado.mensaje;
            mensajeError.style.display = 'block';
        }
    } catch (error) {
        console.error('Error en el login:', error);
        mensajeError.innerText = "Error de conexión con el servidor";
        mensajeError.style.display = 'block';
    }
});