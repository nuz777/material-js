/* ── Controlador de autenticación ── */
import { login } from '../services/auth.service.js'
import { navigate } from '../router.js'
import { renderLogin } from '../views/LoginPage.js'

/* ── Renderiza la vista de login y configura el formulario ── */
export function loadLogin() {
  document.getElementById('app').innerHTML = renderLogin()
  setupLoginForm()
}

/* ── Configura el evento submit del formulario de inicio de sesión ── */
function setupLoginForm() {
  const form = document.getElementById('loginForm')
  const errorEl = document.getElementById('loginError')

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    errorEl.classList.add('hidden')

    const email = document.getElementById('email').value
    const password = document.getElementById('password').value

    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      errorEl.textContent = err.message
      errorEl.classList.remove('hidden')
    }
  })
}
