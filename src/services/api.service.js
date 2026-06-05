/* ── Cliente HTTP para la API REST ── */
const API_URL = 'http://localhost:3000'

/* ── Realiza una petición GET ── */
export async function get(endpoint) {
  const res = await fetch(`${API_URL}${endpoint}`)
  if (!res.ok) throw new Error('Error al obtener datos')
  return res.json()
}

/* ── Realiza una petición POST ── */
export async function post(endpoint, data) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Error al crear')
  return res.json()
}

/* ── Realiza una petición PATCH ── */
export async function patch(endpoint, data) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Error al actualizar') 
  return res.json()
}

/* ── Realiza una petición DELETE ── */
export async function del(endpoint) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: 'DELETE'
  })
  if (!res.ok) throw new Error('Error al eliminar')
  return res.json()
}
