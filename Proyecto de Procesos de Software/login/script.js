// script.js - Login con validación de credenciales demo y toggle de contraseña
document.addEventListener("DOMContentLoaded", () => {
  // Elementos del DOM
  const adminBtn = document.getElementById("adminBtn");
  const userBtn = document.getElementById("userBtn");
  const recoverBtn = document.getElementById("recoverBtn");
  const message = document.getElementById("message");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const togglePassword = document.getElementById("togglePassword");
  const toggleIcon = togglePassword ? togglePassword.querySelector("i") : null;

  // Credenciales demo (SOLO FRONTEND, para pruebas locales)
  const CREDENCIALES = {
    admin: { email: "admin@panaderia.com", password: "Admin123" },
    usuario: { email: "usuario@panaderia.com", password: "Usuario123" }
  };

  // Muestra un mensaje en pantalla (tipo: "error"|"success"|"info")
  function mostrarMensaje(texto, tipo = "error") {
    if (!message) return;
    message.textContent = texto;
    message.style.display = "block";
    if (tipo === "success") message.style.color = "green";
    else if (tipo === "info") message.style.color = "#c08b2b";
    else message.style.color = "#c94f2c";
  }

  // Validaciones básicas de campos
  function validarCamposBasicos() {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    if (email === "" || password === "") {
      mostrarMensaje("Por favor, completa todos los campos.", "error");
      return false;
    }
    return true;
  }

  // Valida credenciales contra las de demo para el rol esperado
  function validarCredencialesParaRol(rolEsperado) {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const esperado = CREDENCIALES[rolEsperado];
    if (!esperado) return false;
    return email === esperado.email && password === esperado.password;
  }

  // Toggle mostrar/ocultar contraseña (si existe el botón)
  if (togglePassword && toggleIcon) {
    togglePassword.addEventListener("click", () => {
      const tipo = passwordInput.getAttribute("type") === "password" ? "text" : "password";
      passwordInput.setAttribute("type", tipo);
      toggleIcon.classList.toggle("bi-eye");
      toggleIcon.classList.toggle("bi-eye-slash");
    });
  }

  // Handler Admin
  if (adminBtn) {
    adminBtn.addEventListener("click", () => {
      if (!validarCamposBasicos()) return;
      if (!validarCredencialesParaRol("admin")) {
        mostrarMensaje("Credenciales de administrador incorrectas.", "error");
        return;
      }
      localStorage.setItem("rol", "admin");
      mostrarMensaje("Inicio de sesión como Administrador...", "success");
      setTimeout(() => (window.location.href="../inicioAdmin/inicio.html"), 800);
    });
  }

  // Handler Usuario
  if (userBtn) {
    userBtn.addEventListener("click", () => {
      if (!validarCamposBasicos()) return;
      if (!validarCredencialesParaRol("usuario")) {
        mostrarMensaje("Credenciales de usuario incorrectas.", "error");
        return;
      }
      localStorage.setItem("rol", "usuario");
      mostrarMensaje("Inicio de sesión como Usuario...", "success");
      setTimeout(() => (window.location.href = "../inicioUsuario/inicio.html"), 800);
    });
  }

  // Recuperar contraseña (mensaje informativo)
  if (recoverBtn) {
    recoverBtn.addEventListener("click", () => {
      const email = emailInput.value.trim();
      if (!email) {
        mostrarMensaje("Ingresa tu correo/usuario para recuperar la cuenta.", "info");
        return;
      }
      // Simulación: aquí podrías mostrar un modal o enviar una petición real
      mostrarMensaje(`Se ha enviado un enlace de recuperación a ${email} (simulado).`, "info");
    });
  }
});
