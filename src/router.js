/* ── Almacén interno de rutas ── */
let routes = {}

/* ── Navega a una ruta cambiando el hash de la URL ── */
export function navigate(path) {
  window.location.hash = path
}

/* ── Obtiene la ruta actual desde el hash ── */
export function getCurrentPath() {
  return window.location.hash.slice(1) || '/login'
}

/* ── Refresca la vista actual ── */
export function refresh() {
  const path = getCurrentPath()
  const route = routes[path]
  if (route) route.render()
}

/* ── Inicializa el enrutador con hash-based routing ── */
export function initRouter(routeMap) {
  routes = routeMap

  /* ── Maneja el cambio de ruta evaluando guardias y renderizando ── */
  async function handleRoute() {
    const path = getCurrentPath()
    const route = routes[path]

    if (route && route.guard && !route.guard()) {
      navigate('/login')
      return
    }
    if (route) {
      await route.render()
    } else {
      navigate('/login')
    }
  }

  window.addEventListener('hashchange', handleRoute)
  handleRoute()
}
