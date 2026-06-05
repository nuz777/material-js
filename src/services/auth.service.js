/* ── Servicio de autenticación ── */
import { get } from './api.service.js'

const SESSION_KEY = 'session'

/* ── Inicia sesión verificando credenciales contra la API ── */
export async function login(email, password) {
  const users = await get(`/users?email=${email}&password=${password}`)
  if (users.length === 0) {
    throw new Error('Credenciales inválidas')
  }
  const user = users[0]
  const sessionData = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData))
  return sessionData
}

/* ── Cierra la sesión eliminando los datos del almacenamiento ── */
export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

/* ── Obtiene la sesión actual desde localStorage ── */
export function getSession() {
  const data = localStorage.getItem(SESSION_KEY)
  return data ? JSON.parse(data) : null
}

/* ── Verifica si el usuario está autenticado ── */
export function isAuthenticated() {
  return getSession() !== null
}

/* ── Verifica si el usuario tiene rol de MANAGER ── */
export function isManager() {
  const session = getSession()
  return session && session.role === 'MANAGER'
}

/* ── Devuelve los datos del usuario en sesión ── */
export function getCurrentUser() {
  return getSession()
}
