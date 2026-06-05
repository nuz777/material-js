/* ── Controlador del Dashboard ── */
import { get } from '../services/api.service.js'
import { isManager, getCurrentUser } from '../services/auth.service.js'
import { renderManagerDashboard, renderCollaboratorDashboard } from '../views/DashboardPage.js'

/* ── Carga los datos del dashboard según el rol del usuario ── */
export async function loadDashboard() {
  let projects = []

  try {
    projects = await get('/projects')
  } catch {
    return '<div class="msg-error">Error al cargar datos del dashboard</div>'
  }

  /* ── Vista para managers: estadísticas globales ── */
  if (isManager()) {
    const data = {
      total: projects.length,
      activos: projects.filter(p => p.status === 'activo').length,
      finalizados: projects.filter(p => p.status === 'finalizado').length,
      pendientes: projects.filter(p => p.status === 'pendiente').length
    }
    return renderManagerDashboard(data)
  }

  /* ── Vista para colaboradores: solo sus proyectos asignados ── */
  const user = getCurrentUser()
  const misProyectos = projects.filter(p => p.responsable === user.name)
  const data = { total: misProyectos.length, projects: misProyectos }

  return renderCollaboratorDashboard(data)
}
