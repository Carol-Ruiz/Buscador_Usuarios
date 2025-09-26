import { useAuth } from "../context/AuthContext"
import { Navigate } from "react-router-dom"
export function PrivateRoute({ children }) {
  const { user } = useAuth()
    return user ? children : <Navigate to="/login" />
  }

import { useState } from "react"
import { useAuth } from "../context/AuthContext"
export default function Login() {

    const { login } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        login(username, password);
    };

    return (
        <div>
            <form action="" onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm mx-auto mt-10 p-6 border border-gray-300 rounded shadow">
                <h2 className="text-lg font-semibold">Iniciar sesión</h2>
                <input value={username} onChange={(e) => setUsername(e.target.value)} className="border border-gray-300 p-2 rounded" type="text" placeholder="Usuario" />
                <input value={password} onChange={(e) => setPassword(e.target.value)} className="border border-gray-300 p-2 rounded" type="password" placeholder="Contraseña" />
                <button className="bg-blue-500 text-white p-2 rounded" type="submit">Entrar</button>
            </form>
        </div>

    )

}

