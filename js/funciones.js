// archivo de funciones auxiliares

// validar que el nombre solo tenga letras y espacios
function validarNombre(nombre) {
    // recorro cada letra del nombre con for-of
    for (let letra of nombre) {
        // verifico si es un numero
        if (letra >= '0' && letra <= '9') {
            return false; 
        }
    }
    return true; 
}


// guardar datos en localStorage
function guardarDatos() {
    try {
        let datos = {
            cola: cola,
            atendidos: atendidos
        };
        localStorage.setItem('turneraData', JSON.stringify(datos));
    } catch (error) {
        console.error('Error al guardar datos:', error);
    }
}


// recuperar datos del localStorage
function recuperarDatos() {
    try {
        let datosGuardados = localStorage.getItem('turneraData');
        if (datosGuardados) {
            let datos = JSON.parse(datosGuardados);
            cola = datos.cola || [];
            atendidos = datos.atendidos || 0;
        }
    } catch (error) {
        console.error('Error al recuperar datos:', error);
        cola = [];
        atendidos = 0;
    }
}


// borrar todos los datos
function borrarDatos() {
    Swal.fire({
        title: '¿Estás seguro?',
        text: 'Se borrarán todos los datos guardados',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#604691',
        cancelButtonColor: '#dc3545',
        confirmButtonText: 'Sí, borrar todo',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('turneraData');
            cola = [];
            atendidos = 0;
            mostrarCola();
            contar();
            
            Swal.fire({
                title: 'Borrado',
                text: 'Todos los datos han sido eliminados',
                icon: 'success',
                confirmButtonColor: '#604691'
            });
        }
    });
}


// cargar usuarios desde el archivo JSON
function cargarUsuariosJSON() {
    return fetch('./data/usuarios.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No se pudo cargar el archivo JSON');
            }
            return response.json();
        })
        .then(data => {
            usuarios = data;
            return usuarios;
        })
        .catch(error => {
            console.error('Error al cargar usuarios:', error);
            Swal.fire({
                title: 'Error',
                text: 'No se pudieron cargar los usuarios predefinidos',
                icon: 'error',
                confirmButtonColor: '#604691'
            });
            return [];
        })
        .finally(() => {
            console.log('Intento de carga de usuarios finalizado');
        });
}


// mostrar comprobante como recomendacion del profe ultima clase
function mostrarComprobante(usuario) {
    Swal.fire({
        title: '¡Turno Confirmado!',
        html: `
            <div style="text-align: left; padding: 20px;">
                <p><strong>Nombre:</strong> ${usuario.nombre}</p>
                <p><strong>Máquina:</strong> ${usuario.maquina}</p>
                <p><strong>Tipo:</strong> ${usuario.tipo}</p>
                <p><strong>Número de turno:</strong> ${cola.length}</p>
                <hr>
                <p style="font-size: 14px; color: #666;">
                    Por favor, espera tu turno. 
                    Te avisaremos cuando sea tu momento.
                </p>
            </div>
        `,
        icon: 'success',
        confirmButtonColor: '#604691',
        confirmButtonText: 'Entendido'
    });
}


// modificar maquina de un usuario sin perder su turno
function modificarMaquina(id) {

    let usuarioEncontrado = null;
    for (let usuario of cola) {
        if (usuario.id === id) {
            usuarioEncontrado = usuario;
            break;
        }
    }
    
    if (!usuarioEncontrado) {
        return;
    }
    
    
    Swal.fire({
        title: 'Cambiar Máquina',
        html: `
            <p>Usuario: <strong>${usuarioEncontrado.nombre}</strong></p>
            <p>Máquina actual: <strong>${usuarioEncontrado.maquina}</strong></p>
            <select id="nueva-maquina" class="swal2-input">
                <option value="">Seleccionar máquina</option>
                <option value="Cinta">Cinta</option>
                <option value="Bicicleta">Bicicleta</option>
                <option value="Elíptica">Elíptica</option>
                <option value="Pesas">Pesas</option>
                <option value="Remo">Remo</option>
                <option value="Prensa">Prensa</option>
            </select>
        `,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#604691',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Cambiar',
        cancelButtonText: 'Cancelar',
        preConfirm: () => {
            const nuevaMaquina = document.getElementById('nueva-maquina').value;
            if (!nuevaMaquina) {
                Swal.showValidationMessage('Por favor selecciona una máquina');
                return false;
            }
            return nuevaMaquina;
        }
    }).then((result) => {
        if (result.isConfirmed && result.value) {
            
            for (let usuario of cola) {
                if (usuario.id === id) {
                    usuario.maquina = result.value;
                    break;
                }
            }
            
            mostrarCola();
            guardarDatos();
            
            Swal.fire({
                title: 'Máquina actualizada',
                text: `Nueva máquina: ${result.value}`,
                icon: 'success',
                confirmButtonColor: '#604691'
            });
        }
    });
}

