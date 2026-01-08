import { useState } from 'react'

function App() {
  // Estado para almacenar la lista de tareas
  const [tareas, setTareas] = useState([])
  
  // Estado para almacenar el valor del input
  const [nuevaTarea, setNuevaTarea] = useState('')

  // Función para agregar una nueva tarea
  const agregarTarea = () => {
    if (nuevaTarea.trim() !== '') {
      setTareas([...tareas, nuevaTarea])
      setNuevaTarea('') // Limpiar el input
    }
  }

  // Función para manejar el Enter en el input
  const manejarEnter = (e) => {
    if (e.key === 'Enter') {
      agregarTarea()
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Lista de Tareas con useState</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          onKeyPress={manejarEnter}
          placeholder="Escribe una nueva tarea..."
          style={{ padding: '8px', width: '250px', marginRight: '10px' }}
        />
        <button 
          onClick={agregarTarea}
          style={{ padding: '8px 15px', cursor: 'pointer' }}
        >
          Agregar
        </button>
      </div>

      <div>
        <h2>Tareas ({tareas.length})</h2>
        {tareas.length === 0 ? (
          <p>No hay tareas. ¡Agrega una!</p>
        ) : (
          <ul>
            {tareas.map((tarea, index) => (
              <li key={index} style={{ marginBottom: '5px' }}>
                {tarea}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
