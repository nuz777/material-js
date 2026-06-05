/* ── Layout principal de la aplicación ── */
import { getCurrentUser, logout } from '../services/auth.service.js'
import { navigate } from '../router.js'

/* ── Renderiza la estructura completa con header, navegación y contenido ── */
export function renderLayout(content) {
  const user = getCurrentUser()
  const hash = window.location.hash

  return `
    <div class="app-layout">
      <header class="header">
        <div class="header-brand">
          <div class="header-brand-logo">P</div>
          <h1>ProjectManager</h1>
        </div>
        <div class="header-user">
          <span class="badge ${user.role.toLowerCase()}">${user.role}</span>
          <span>${user.name}</span>
          <button class="btn btn-ghost btn-sm" id="logoutBtn">Salir</button>
        </div>
      </header>

      <nav class="nav">
        <a href="#/dashboard" class="${hash === '#/dashboard' ? 'active' : ''}">Dashboard</a>
        <a href="#/projects" class="${hash === '#/projects' ? 'active' : ''}">Proyectos</a>
      </nav>

      <main class="content">${content}</main>
    </div>
  `
}

/* ── Configura el evento de cierre de sesión ── */
export function setupLayoutEvents() {
  const btn = document.getElementById('logoutBtn')
  if (btn) {
    btn.addEventListener('click', () => {
      logout()
      navigate('/login')
    })
  }
}
