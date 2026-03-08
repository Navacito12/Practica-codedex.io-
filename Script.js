// 1. CONFIGURACIÓN: Pon el nombre de tu archivo aquí
const PAGINA_DESTINO = "WEBSITE.html"; 

// 2. Credenciales de prueba
const DEMO_USER = "admin@organicfood.com";
const DEMO_PASS = "1234";

// 3. FUNCIÓN PARA EL BOTÓN DE REGISTRO (El que me pediste)
function ejecutarRegistro() {
    const btnRegister = document.getElementById("btnRegisterRedirect");
    
    // Desactivamos el botón para que no den mil clics
    btnRegister.disabled = true;
    btnRegister.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span> Procesando...`;

    // Mostramos el aviso verde (Toast)
    showToast("¡Cuenta creada! Saltando a la página principal...");

    // Esperamos 2 segundos y REDIRIGIMOS
    setTimeout(() => {
        window.location.href = PAGINA_DESTINO; 
    }, 2000);
}

// 4. LÓGICA DE INICIAR SESIÓN (También redirige si los datos son correctos)
const loginForm = document.getElementById("loginForm");
const btnLogin = document.getElementById("btnLogin");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validación de campos vacíos
    if (!loginForm.checkValidity()) {
        loginForm.classList.add("was-validated");
        return;
    }

    // Efecto de carga en el botón
    btnLogin.disabled = true;
    btnLogin.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span> Entrando...`;

    setTimeout(() => {
        if (email === DEMO_USER && password === DEMO_PASS) {
            // ÉXITO: Muestra alerta y redirige
            document.getElementById("alertSuccess").classList.remove("d-none");
            document.getElementById("alertError").classList.add("d-none");
            
            setTimeout(() => { 
                window.location.href = PAGINA_DESTINO; 
            }, 1500);
        } else {
            // ERROR: Muestra alerta roja y vibra
            document.getElementById("alertError").classList.remove("d-none");
            document.getElementById("alertSuccess").classList.add("d-none");
            btnLogin.disabled = false;
            btnLogin.innerHTML = `Iniciar Sesión`;
            
            const card = document.querySelector(".card-login");
            card.classList.add("shake");
            setTimeout(() => card.classList.remove("shake"), 500);
        }
    }, 1500);
});


document.getElementById("togglePassword").addEventListener("click", function() {
    const passInput = document.getElementById("password");
    const icon = document.getElementById("eyeIcon");
    const isPass = passInput.type === "password";
    passInput.type = isPass ? "text" : "password";
    icon.className = isPass ? "bi bi-eye-slash" : "bi bi-eye";
});

function showToast(msg) {
    document.getElementById("toastMsg").textContent = msg;
    const toastElement = document.getElementById("liveToast");
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
}

function socialLogin(p) { showToast(`Conectando con ${p}...`); }