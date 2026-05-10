document.getElementById('formRegistro').addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
        nombre: e.target.nombre.value,
        apellido: e.target.apellido.value,
        email: e.target.email.value,
        password: e.target.password.value
    };

    try {
        const respuesta = await fetch('/api/registrar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();
        alert(resultado.mensaje);
        
        if (respuesta.ok) {
            window.location.href = 'loggin.html';
        }
    } catch (error) {
        console.error('Error al registrar:', error);
    }
});