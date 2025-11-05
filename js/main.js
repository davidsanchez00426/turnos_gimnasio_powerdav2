// archivo principal de la aplicacion

// variables globales
let usuarios = [];
let cola = [];
let atendidos = 0;


// agregar usuario a la cola
function agregar() {
    let nombre = document.getElementById('nombre').value;
    let maquina = document.getElementById('maquina').value;
    
    
    if (nombre === '') {
        Swal.fire({
            title: 'Campo vacío',
            text: 'Por favor ingresa un nombre',
            icon: 'warning',
            confirmButtonColor: '#604691'
        });
        return;
    }
    
    // verifico que se haya seleccionado una maquina
    if (maquina === '') {
        Swal.fire({
            title: 'Máquina no seleccionada',
            text: 'Por favor selecciona una máquina',
            icon: 'warning',
            confirmButtonColor: '#604691'
        });
        return;
    }
    
    
    if (!validarNombre(nombre)) {
        Swal.fire({
            title: 'Nombre inválido',
            text: 'El nombre solo puede contener letras, no números',
            icon: 'error',
            confirmButtonColor: '#604691'
        });
        return;
    }
    
    
    let nuevoUsuario = {
        id: Date.now(),
        nombre: nombre,
        tipo: 'nuevo',
        maquina: maquina
    };
    
    
    cola.push(nuevoUsuario);
    
    // limpiar los campos
    document.getElementById('nombre').value = '';
    document.getElementById('maquina').value = '';
    
    
    mostrarCola();
    contar();
    guardarDatos();
    
    // mostar el comprobante
    mostrarComprobante(nuevoUsuario);
}


// pasar al siguiente usuario
function siguiente() {
    if (cola.length === 0) {
        Swal.fire({
            title: 'Cola vacía',
            text: 'No hay usuarios en espera',
            icon: 'info',
            confirmButtonColor: '#604691'
        });
        return;
    }
    
    
    let usuario = cola.shift();
    
    
    document.getElementById('actual').textContent = usuario.nombre + ' - ' + usuario.maquina;
    atendidos = atendidos + 1;
    
    
    mostrarCola();
    contar();
    guardarDatos();
    
    
    Swal.fire({
        title: 'Turno en curso',
        text: `Atendiendo a: ${usuario.nombre}`,
        icon: 'success',
        confirmButtonColor: '#604691',
        timer: 2000
    });
}


// limpiar toda la cola
function limpiar() {
    if (cola.length === 0) {
        Swal.fire({
            title: 'Cola vacía',
            text: 'No hay turnos para limpiar',
            icon: 'info',
            confirmButtonColor: '#604691'
        });
        return;
    }
    
    Swal.fire({
        title: '¿Limpiar cola?',
        text: 'Se eliminarán todos los turnos en espera',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#604691',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, limpiar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            cola = [];
            mostrarCola();
            contar();
            guardarDatos();
            
            Swal.fire({
                title: 'Cola limpiada',
                text: 'Todos los turnos fueron eliminados',
                icon: 'success',
                confirmButtonColor: '#604691'
            });
        }
    });
}


// cancelar un turno especifico
function cancelarTurno(id) {
    
    let nombreUsuario = '';
    for (let usuario of cola) {
        if (usuario.id === id) {
            nombreUsuario = usuario.nombre;
            break;
        }
    }
    
    Swal.fire({
        title: '¿Cancelar turno?',
        text: `¿Deseas cancelar el turno de ${nombreUsuario}?`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, cancelar',
        cancelButtonText: 'No'
    }).then((result) => {
        if (result.isConfirmed) {
            
            let nuevaCola = [];
            for (let usuario of cola) {
                if (usuario.id !== id) {
                    nuevaCola.push(usuario);
                }
            }
            cola = nuevaCola;
            
            mostrarCola();
            contar();
            guardarDatos();
            
            Swal.fire({
                title: 'Turno cancelado',
                text: `El turno de ${nombreUsuario} ha sido cancelado`,
                icon: 'success',
                confirmButtonColor: '#604691'
            });
        }
    });
}


// mostrar la cola de usuarios
function mostrarCola() {
    let div = document.getElementById('cola');
    div.innerHTML = '';
    
    let contador = 1;

    // uso foreach para recorrer la cola
    cola.forEach(usuario => {
        let usuarioDiv = document.createElement('div');
        usuarioDiv.className = 'usuario';
        
        //  texto del usuario
        let textoUsuario = document.createElement('span');
        textoUsuario.textContent = contador + '. ' + usuario.nombre + ' (' + usuario.tipo + ') - Máquina: ' + usuario.maquina;
        
        // botones
        let contenedorBotones = document.createElement('div');
        
        //  modificar la maquina
        let botonModificar = document.createElement('button');
        botonModificar.textContent = 'Cambiar';
        botonModificar.className = 'btn-modificar';
        botonModificar.addEventListener('click', function() {
            modificarMaquina(usuario.id);
        });
        
        //  cancelar el turno
        let botonCancelar = document.createElement('button');
        botonCancelar.textContent = 'Cancelar';
        botonCancelar.className = 'btn-cancelar';
        botonCancelar.addEventListener('click', function() {
            cancelarTurno(usuario.id);
        });
        
        // botones al contenedor
        contenedorBotones.appendChild(botonModificar);
        contenedorBotones.appendChild(botonCancelar);
        
        //
        usuarioDiv.appendChild(textoUsuario);
        usuarioDiv.appendChild(contenedorBotones);
        div.appendChild(usuarioDiv);
        
        contador++;
    });
}


// contar usuarios en cola
function contar() {
    // uso reduce para contar los usuarios
    let totalEnCola = cola.reduce((contador, usuario) => {
        return contador + 1;
    }, 0);
    
    document.getElementById('total').textContent = totalEnCola;
    document.getElementById('atendidos').textContent = atendidos;
}


// botones de usuarios rapidos
function crearBotones() {
    let div = document.getElementById('agregar-usuario');
    
    
    let titulo = document.createElement('h3');
    titulo.textContent = 'Usuarios rápidos:';
    div.appendChild(titulo);
    
    
    usuarios.forEach(usuario => {
        let boton = document.createElement('button');
        boton.textContent = usuario.nombre;
        boton.className = 'btn-rapido';
        boton.addEventListener('click', function() {
            agregarUsuario(usuario.nombre);
        });
        div.appendChild(boton);
    });
    
    // boton de borrar todo
    let botonBorrar = document.createElement('button');
    botonBorrar.textContent = 'Borrar todo';
    botonBorrar.className = 'btn-borrar';
    botonBorrar.addEventListener('click', borrarDatos);
    div.appendChild(botonBorrar);
}


// agregar un usuario predefinido a la cola
function agregarUsuario(nombre) {
    
    for (let usuario of usuarios) {
        if (usuario.nombre === nombre) {
            let usuarioCopia = {
                id: Date.now(),
                nombre: usuario.nombre,
                tipo: usuario.tipo,
                maquina: usuario.maquina
            };
            
            cola.push(usuarioCopia);
            mostrarCola();
            contar();
            guardarDatos();
            
            
            mostrarComprobante(usuarioCopia);
            break;
        }
    }
}


// funcion de inicializacion
async function inicializar() {
    try {
        // usuarios desde el JSON
        await cargarUsuariosJSON();
        
        // datos guardados
        recuperarDatos();
        
        // botones de usuarios rapidos
        crearBotones();
        
        
        mostrarCola();
        contar();
    } catch (error) {
        console.error('Error al inicializar:', error);
        Swal.fire({
            title: 'Error de inicialización',
            text: 'Hubo un problema al iniciar la aplicación',
            icon: 'error',
            confirmButtonColor: '#604691'
        });
    } finally {
        console.log('Inicialización completada');
    }
}



document.getElementById('btn-agregar').addEventListener('click', agregar);
document.getElementById('btn-siguiente').addEventListener('click', siguiente);
document.getElementById('btn-limpiar').addEventListener('click', limpiar);


document.getElementById('nombre').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregar();
    }
});

// inicializo la aplicacion
inicializar();
