/* ── Controlador de Proyectos ── */
import { get, post, patch, del } from '../services/api.service.js'
import { isManager, getCurrentUser } from '../services/auth.service.js'
import { renderProjectsList, renderProjectModal } from '../views/ProjectsPage.js'
import { refresh } from '../router.js'

/* ── Carga la lista de proyectos según el rol del usuario ── */
export async function loadProjects() {
  const user = getCurrentUser()
  let projects = []

  try {
    const all = await get('/projects')
    projects = isManager() ? all : all.filter(p => p.responsable === user.name)
  } catch {
    return '<div class="msg-error">Error al cargar proyectos</div>'
  }

  const html = renderProjectsList(projects, isManager()) + renderProjectModal()
  return html
}

/* ── Configura los eventos de la página de proyectos (modal, edición, eliminación, cambio de estado) ── */
export function setupProjectsEvents() {
  const modal = document.getElementById('modal')
  const form = document.getElementById('projectForm')
  const closeBtn = document.getElementById('modalClose')

  /* ── Cerrar modal al hacer clic en la X o fuera del modal ── */
  if (closeBtn) closeBtn.onclick = () => modal.classList.add('hidden')
  window.onclick = (e) => { if (e.target === modal) modal.classList.add('hidden') }

  /* ── Guardar proyecto (crear o actualizar) al enviar el formulario ── */
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault()
      const id = document.getElementById('projId').value
      const data = {
        name: document.getElementById('projName').value,
        description: document.getElementById('projDesc').value,
        status: document.getElementById('projStatus').value,
        responsable: document.getElementById('projResp').value
      }

      try {
        if (id) {
          await patch(`/projects/${id}`, data)
        } else {
          data.createdAt = new Date().toISOString().split('T')[0]
          await post('/projects', data)
        }
        modal.classList.add('hidden')
        refresh()
      } catch {
        alert('Error al guardar proyecto')
      }
    }
  }

  /* ── Botón para crear un nuevo proyecto ── */
  const createBtn = document.getElementById('btnCreate')
  if (createBtn) {
    createBtn.onclick = () => {
      form.reset()
      document.getElementById('projId').value = ''
      document.getElementById('modalTitle').textContent = 'Nuevo Proyecto'
      modal.classList.remove('hidden')
    }
  }

  /* ── Botones de editar proyecto ── */
  document.querySelectorAll('.btn-edit').forEach(btn => {
    btn.onclick = async () => {
      try {
        const p = await get(`/projects/${btn.dataset.id}`)
        document.getElementById('projId').value = p.id
        document.getElementById('projName').value = p.name
        document.getElementById('projDesc').value = p.description
        document.getElementById('projStatus').value = p.status
        document.getElementById('projResp').value = p.responsable
        document.getElementById('modalTitle').textContent = 'Editar Proyecto'
        modal.classList.remove('hidden')
      } catch {
        alert('Error al cargar proyecto')
      }
    }
  })

  /* ── Botones de eliminar proyecto ── */
  document.querySelectorAll('.btn-danger').forEach(btn => {
    btn.onclick = async () => {
      if (!confirm('¿Eliminar este proyecto?')) return
      try {
        await del(`/projects/${btn.dataset.id}`)
        refresh()
      } catch {
        alert('Error al eliminar')
      }
    }
  })

  /* ── Selectores de cambio de estado ── */
  document.querySelectorAll('.status-select').forEach(sel => {
    sel.onchange = async () => {
      try {
        await patch(`/projects/${sel.dataset.id}`, { status: sel.value })
      } catch {
        alert('Error al actualizar estado')
      }
    }
  })
}
