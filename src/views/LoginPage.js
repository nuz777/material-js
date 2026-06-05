/* ── Vista de inicio de sesión ── */

/* ── Renderiza el formulario de login ── */
export function renderLogin() {
  return `
    <div class="login-page">
      <div class="login-card">
        <div class="login-logo">P</div>
        <h1>ProjectManager</h1>
        <p class="login-subtitle">Inicia sesión para gestionar tus proyectos</p>

        <form id="loginForm">
          <div class="form-group">
            <label for="email">Correo electrónico</label>
            <input type="email" id="email" placeholder="tu@empresa.com" required>
          </div>
          <div class="form-group">
            <label for="password">Contraseña</label>
            <input type="password" id="password" placeholder="Ingresa tu contraseña" required>
          </div>

          <div id="loginError" class="msg-error hidden"></div>

          <button type="submit" class="btn btn-primary btn-full">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  `
}
