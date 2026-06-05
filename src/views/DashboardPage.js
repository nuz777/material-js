/* ── Vista del Dashboard ── */

/* ── Renderiza las estadísticas globales para el rol MANAGER ── */
export function renderManagerDashboard(data) {
  const { total, activos, finalizados, pendientes } = data

  return `
    <h2>Dashboard</h2>
    <div class="stats">
      <div class="stat-card">
        <span class="stat-num">${total}</span>
        <span class="stat-label">Total proyectos</span>
      </div>
      <div class="stat-card active">
        <span class="stat-num">${activos}</span>
        <span class="stat-label">Activos</span>
      </div>
      <div class="stat-card completed">
        <span class="stat-num">${finalizados}</span>
        <span class="stat-label">Finalizados</span>
      </div>
      <div class="stat-card pending">
        <span class="stat-num">${pendientes}</span>
        <span class="stat-label">Pendientes</span>
      </div>
    </div>
  `
}

/* ── Renderiza los proyectos asignados para el rol COLLABORATOR ── */
export function renderCollaboratorDashboard(data) {
  const { total, projects } = data

  const list = projects.length === 0
    ? '<p class="empty">No tienes proyectos asignados</p>'
    : projects.map(p => `
      <div class="project-row">
        <span class="project-name">${p.name}</span>
        <span class="badge ${p.status}">${p.status}</span>
      </div>
    `).join('')

  return `
    <h2>Dashboard</h2>
    <div class="stats">
      <div class="stat-card active">
        <span class="stat-num">${total}</span>
        <span class="stat-label">Proyectos asignados</span>
      </div>
    </div>
    <h3>Estado de mis proyectos</h3>
    <div class="project-list">${list}</div>
  `
}
