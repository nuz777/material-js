/* ── Vista de Proyectos ── */

/* ── Renderiza la tabla de proyectos con acciones según el rol ── */
export function renderProjectsList(projects, isManager) {
  if (projects.length === 0) return '<p class="empty">No hay proyectos disponibles</p>'

  let rows = ''

  for (const p of projects) {
    let action = ''

    /* ── Managers ven botones de editar/eliminar; colaboradores ven selector de estado ── */
    if (isManager) {
      action = `
        <button class="btn btn-sm btn-edit" data-id="${p.id}">Editar</button>
        <button class="btn btn-sm btn-danger" data-id="${p.id}">Eliminar</button>
      `
    } else {
      action = `
        <select class="status-select" data-id="${p.id}">
          <option value="pendiente" ${p.status === 'pendiente' ? 'selected' : ''}>Pendiente</option>
          <option value="activo" ${p.status === 'activo' ? 'selected' : ''}>Activo</option>
          <option value="finalizado" ${p.status === 'finalizado' ? 'selected' : ''}>Finalizado</option>
        </select>
      `
    }

    rows += `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.description}</td>
        <td><span class="badge ${p.status}">${p.status}</span></td>
        <td>${p.responsable}</td>
        <td>${p.createdAt}</td>
        <td><div class="actions-cell">${action}</div></td>
      </tr>
    `
  }

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Responsable</th>
            <th>Fecha</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `
}

/* ── Renderiza el modal para crear o editar proyectos ── */
export function renderProjectModal() {
  return `
    <div id="modal" class="modal hidden">
      <div class="modal-body">
        <button class="modal-close" id="modalClose">&times;</button>
        <h3 id="modalTitle">Nuevo Proyecto</h3>
        <form id="projectForm">
          <input type="hidden" id="projId">
          <div class="form-group">
            <label for="projName">Nombre</label>
            <input type="text" id="projName" required>
          </div>
          <div class="form-group">
            <label for="projDesc">Descripción</label>
            <textarea id="projDesc" required></textarea>
          </div>
          <div class="form-group">
            <label for="projStatus">Estado</label>
            <select id="projStatus">
              <option value="pendiente">Pendiente</option>
              <option value="activo">Activo</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </div>
          <div class="form-group">
            <label for="projResp">Responsable</label>
            <input type="text" id="projResp" required>
          </div>
          <button type="submit" class="btn btn-primary btn-full">Guardar</button>
        </form>
      </div>
    </div>
  `
}
