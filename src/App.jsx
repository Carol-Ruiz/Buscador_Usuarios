import Card from './componentes/card'
import SearchInput from './componentes/Searchinput'
import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'


export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [error, setError] = useState(null)

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:3001/usuarios')
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (err) {
      setError('Error l cargar usuarios')
      console.log(err)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  },[])

  const filtrarUsuarios = useCallback((query) => {
    const q = query.trim().toLowerCase()
    const resultados = usuarios.filter(usuario =>
      [usuario.nombre, usuario.apellidos, usuario.perfil, usuario.intereses, usuario.correo].some(campo =>
        String(campo).toLowerCase().includes(q)
      )
    )
    setFiltrados(resultados)
  }, [usuarios])

  console.log(usuarios)

  return (
    <div>
      <h1>BUSCADOR DE USUARIOS</h1>
      <SearchInput onSearch={filtrarUsuarios} />
      {filtrados.map(usuario => (<Card key={usuario.id} usuario={usuario} />))}
    </div>
  )
}