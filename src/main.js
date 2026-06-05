/* ── Punto de entrada de la aplicación ── */
import './style.css'
import { initRouter, navigate } from './router.js'
import { isAuthenticated } from './services/auth.service.js'
import { renderLayout, setupLayoutEvents } from './views/Layout.js'
import { loadLogin } from './controllers/LoginController.js'
import { loadDashboard } from './controllers/DashboardController.js'
import { loadProjects, setupProjectsEvents } from './controllers/ProjectsController.js'

/* ── Renderiza una vista dentro del layout principal ── */
async function renderView(controllerFn, setupFn) {
  const app = document.getElementById('app')
  const content = await controllerFn()
  app.innerHTML = renderLayout(content)
  setupLayoutEvents()
  if (setupFn) setupFn()
}

/* ── Definición de rutas con guardias de autenticación ── */
const routes = {
  '/login': {
    guard: () => true,
    render: async () => {
      if (isAuthenticated()) return navigate('/dashboard')
      loadLogin()
    }
  },
  '/dashboard': {
    guard: () => isAuthenticated(),
    render: () => renderView(loadDashboard)
  },
  '/projects': {
    guard: () => isAuthenticated(),
    render: () => renderView(loadProjects, setupProjectsEvents)
  }
}

/* ── Inicializa el enrutador con las rutas definidas ── */
initRouter(routes)
