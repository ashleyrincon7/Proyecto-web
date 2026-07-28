import { auth } from './firebase-config.js';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

const inputEmail   = document.getElementById('edtemail');
const inputPsw      = document.getElementById('edtpassword');
const btnEntrar     = document.getElementById('btnlogin');
const btnRegistrar  = document.getElementById('btnsave');
const btnSalir      = document.getElementById('btnout');
const txtEstado     = document.getElementById('estado');

const authGate      = document.getElementById('authGate');
const appContent    = document.getElementById('appContent');
const topbar        = document.getElementById('topbar');
const authForm      = document.getElementById('authForm');
const authTitulo    = document.getElementById('authTitulo');
const tabLogin      = document.getElementById('tabLogin');
const tabRegistro   = document.getElementById('tabRegistro');

let modo = 'login';

function mensajeError(codigo){
    const mapa = {
        'auth/invalid-email': 'El correo electrónico no es válido.',
        'auth/missing-password': 'Escribe una contraseña.',
        'auth/user-not-found': 'No existe una cuenta con ese correo.',
        'auth/wrong-password': 'La contraseña es incorrecta.',
        'auth/invalid-credential': 'Correo o contraseña incorrectos.',
        'auth/invalid-login-credentials': 'Correo o contraseña incorrectos.',
        'auth/email-already-in-use': 'Ya existe una cuenta registrada con ese correo.',
        'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
        'auth/too-many-requests': 'Demasiados intentos fallidos. Espera un momento e inténtalo de nuevo.',
        'auth/network-request-failed': 'Problema de conexión. Revisa tu internet e inténtalo de nuevo.'
    };
    return mapa[codigo] || 'Ocurrió un error. Inténtalo de nuevo.';
}

function mostrarEstado(mensaje, tipo){
    txtEstado.textContent = mensaje;
    txtEstado.classList.remove('is-error', 'is-ok');
    if (tipo) txtEstado.classList.add(tipo);
}

function ponerCargando(cargando){
    btnEntrar.disabled = cargando;
    btnRegistrar.disabled = cargando;
}

function conLimiteDeTiempo(promesa, ms = 12000){
    return Promise.race([
        promesa,
        new Promise((_, reject) => setTimeout(() => {
            reject({ code: 'auth/network-request-failed' });
        }, ms))
    ]);
}

function activarModo(nuevoModo){
    modo = nuevoModo;
    mostrarEstado('', null);

    const esLogin = modo === 'login';
    tabLogin.classList.toggle('is-active', esLogin);
    tabRegistro.classList.toggle('is-active', !esLogin);
    tabLogin.setAttribute('aria-selected', esLogin ? 'true' : 'false');
    tabRegistro.setAttribute('aria-selected', !esLogin ? 'true' : 'false');

    authTitulo.textContent = esLogin ? 'Iniciar sesión' : 'Crear cuenta';
    btnEntrar.hidden = !esLogin;
    btnRegistrar.hidden = esLogin;
    inputPsw.setAttribute('autocomplete', esLogin ? 'current-password' : 'new-password');
}

tabLogin.addEventListener('click', () => activarModo('login'));
tabRegistro.addEventListener('click', () => activarModo('registro'));

function formularioValido(){
    if (!inputEmail.value.trim()){
        mostrarEstado('Escribe tu correo electrónico.', 'is-error');
        inputEmail.focus();
        return false;
    }
    if (!inputPsw.value || inputPsw.value.length < 6){
        mostrarEstado('La contraseña debe tener al menos 6 caracteres.', 'is-error');
        inputPsw.focus();
        return false;
    }
    return true;
}

btnEntrar.addEventListener('click', async () => {
    if (!formularioValido()) return;
    ponerCargando(true);
    mostrarEstado('Verificando datos…', null);
    try{
        const credencial = await conLimiteDeTiempo(signInWithEmailAndPassword(
            auth,
            inputEmail.value.trim(),
            inputPsw.value
        ));
        console.log('Sesión iniciada:', credencial.user.email);
    }
    catch(error){
        console.error(error.code, error.message);
        mostrarEstado(mensajeError(error.code), 'is-error');
    }
    finally{
        ponerCargando(false);
    }
});

btnRegistrar.addEventListener('click', async () => {
    if (!formularioValido()) return;
    ponerCargando(true);
    mostrarEstado('Creando cuenta…', null);
    try{
        const credencial = await conLimiteDeTiempo(createUserWithEmailAndPassword(
            auth,
            inputEmail.value.trim(),
            inputPsw.value
        ));
        console.log('Cuenta creada:', credencial.user.email);
    }
    catch(error){
        console.error(error.code, error.message);
        mostrarEstado(mensajeError(error.code), 'is-error');
    }
    finally{
        ponerCargando(false);
    }
});

btnSalir.addEventListener('click', async () => {
    try{
        await signOut(auth);
        console.log('Sesión cerrada');
    }
    catch(error){
        console.error(error.code, error.message);
    }
});

authForm.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if (modo === 'login') btnEntrar.click();
    else btnRegistrar.click();
});

onAuthStateChanged(auth, (usuario) => {
    if (usuario){
        authGate.hidden = true;
        topbar.hidden = false;
        appContent.hidden = false;
        inputEmail.value = '';
        inputPsw.value = '';
        mostrarEstado('', null);
    } else {
        authGate.hidden = false;
        topbar.hidden = true;
        appContent.hidden = true;
        activarModo('login');
    }
});
