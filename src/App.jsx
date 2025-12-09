import { useState } from 'react'
import './App.css'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mensaje, setMensaje] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (email === '' || password === '') {
      setMensaje('Por favor complete todos los campos.')
      return
    }

    setMensaje('Iniciando sesión...')

    setTimeout(() => {
      setMensaje('¡Inicio de sesión exitoso!')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <img
          src="https://www.sena.edu.co/Style%20Library/alayout/images/logoSena.png"
          alt="Logo SENA"
          className="mx-auto w-32 mb-4"
        />
        <h1 className="text-3xl font-bold text-green-700">Iniciar Sesión - SENA</h1>
        <p className="text-gray-700">Accede a tu plataforma de formación</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl w-full max-w-md shadow-lg"
      >
        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Correo electrónico</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600"
            placeholder="usuario@sena.edu.co"
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Contraseña</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600"
            placeholder="••••••••"
          />
        </label>

        {mensaje && (
          <p className="text-center text-sm text-green-700 mb-4">{mensaje}</p>
        )}

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition shadow"
        >
          Iniciar Sesión
        </button>

        <p className="text-center mt-4 text-gray-600 text-sm">
          ¿No tienes cuenta? <a href="#" className="text-green-700 font-semibold">Regístrate</a>
        </p>
      </form>

      <footer className="text-center mt-10 text-gray-600 text-sm">
        © {new Date().getFullYear()} Servicio Nacional de Aprendizaje - SENA
      </footer>
    </div>
  )
}