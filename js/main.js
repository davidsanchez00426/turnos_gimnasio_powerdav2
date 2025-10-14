// uduarios
let usuarios = [
    {id: 1, nombre: 'David', tipo: 'regular'},
    {id: 2, nombre: 'Manuela', tipo: 'vip'},
    {id: 3, nombre: 'Jose', tipo: 'regular'},
    {id: 4, nombre: 'Pedro', tipo: 'vip'},
    {id: 5, nombre: 'Juan', tipo: 'regular'}
];

let cola = [];
let atendidos = 0;

// localstorage
function guardarDatos() {
    let datos = {
        cola: cola,
        atendidos: atendidos
    };
    localStorage.setItem('turneraData', JSON.stringify(datos));
}


function recuperarDatos() {
    let datosGuardados = localStorage.getItem('turneraData');
    if (datosGuardados) {
        let datos = JSON.parse(datosGuardados);
        cola = datos.cola || [];
        atendidos = datos.atendidos || 0;
    }
}


// borrar
function borrarDatos() {
    localStorage.removeItem('turneraData');
    cola = [];
    atendidos = 0;
    mostrarCola();
    contar();
}

// agregar usuario 
function agregar() {
    let nombre = document.getElementById('nombre').value;
    
    if (nombre == '') {
        return;
    }
    
    let nuevoUsuario = {
        id: Date.now(),
        nombre: nombre,
        tipo: 'nuevo'
    };
    
    cola.push(nuevoUsuario);
    document.getElementById('nombre').value = '';
    mostrarCola();
    contar();
    guardarDatos();
}


function siguiente() {
    if (cola.length == 0) {
        return;
    }
    
    let usuario = cola.shift();
    
    document.getElementById('actual').textContent = usuario.nombre;
    atendidos = atendidos + 1;
    
    mostrarCola();
    contar();
    guardarDatos();
}


function limpiar() {
    cola = [];
    mostrarCola();
    contar();
    guardarDatos();
}


function mostrarCola() {
    let div = document.getElementById('cola');
    div.innerHTML = '';
    
    let contador = 1;


// primera de dos funciones superiores - foreach
    cola.forEach(usuario => {
        let usuarioDiv = document.createElement('div');
        usuarioDiv.className = 'usuario';
        usuarioDiv.textContent = contador + '. ' + usuario.nombre + ' (' + usuario.tipo + ')';
        div.appendChild(usuarioDiv);
        contador++;
    });
}


// segunda función de orden superior - reduce
function contar() {
    let totalEnCola = cola.reduce((contador, usuario) => {
        return contador + 1;
    }, 0);
    
    document.getElementById('total').textContent = totalEnCola;
    document.getElementById('atendidos').textContent = atendidos;
}


function crearBotones() {
    let div = document.getElementById('agregar-usuario');
    div.innerHTML = div.innerHTML + '<h3>Usuarios rápidos:</h3>';
    
    usuarios.forEach(usuario => {
        let boton = document.createElement('button');
        boton.textContent = usuario.nombre;
        boton.addEventListener('click', function() {
            agregarUsuario(usuario.nombre);
        });
        div.appendChild(boton);
    });
    
    let botonBorrar = document.createElement('button');
    botonBorrar.textContent = 'Borrar todo';
    botonBorrar.addEventListener('click', borrarDatos);
    div.appendChild(botonBorrar);
}


function agregarUsuario(nombre) {
    for (let usuario of usuarios) {
        if (usuario.nombre === nombre) {
            let usuarioCopia = {
                id: usuario.id,
                nombre: usuario.nombre,
                tipo: usuario.tipo
            };
            cola.push(usuarioCopia);
            mostrarCola();
            contar();
            guardarDatos();
            break;
        }
    }
}


window.onload = function() {
    recuperarDatos();
    crearBotones();
    mostrarCola();
    contar();
    
    document.getElementById('btn-agregar').addEventListener('click', agregar);
    document.getElementById('btn-siguiente').addEventListener('click', siguiente);
    document.getElementById('btn-limpiar').addEventListener('click', limpiar);
    
    document.getElementById('nombre').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            agregar();
        }
    });
};