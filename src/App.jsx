// src/App.jsx
import { useState, useEffect } from 'react';
import './App.css'; // Importaremos los estilos

// Importamos las funciones de Firestore (nuestro backend)
import { 
    collection, 
    getDocs,    // Para el GET
    addDoc,     // Para el POST
    updateDoc,  // Para el PUT
    deleteDoc,  // Para el DELETE
    doc         // Para referenciar un documento específico
} from "firebase/firestore";

// Importamos la conexión a la base de datos que creamos
import { db } from './firebase';

function App() {
  // --- HOOKS DE ESTADO ---
  const [todos, setTodos] = useState([]);
  
  // Guardamos lo que el usuario escribe en el input
  const [newTaskText, setNewTaskText] = useState("");
  
  // Para mostrar un mensaje de "cargando..."
  const [isLoading, setIsLoading] = useState(true);

  // --- REFERENCIA AL BACKEND ---
  const todosCollectionRef = collection(db, "todos");

  // --- FUNCIÓN GET (Leer tareas) ---
  useEffect(() => {
    const fetchTodos = async () => {
      setIsLoading(true);
      const data = await getDocs(todosCollectionRef);
      
      // Mapeamos los datos que nos devuelve Firebase
      const fetchedTodos = data.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      }));

      setTodos(fetchedTodos);
      setIsLoading(false);
    };

    fetchTodos();
  }, []);

  // --- FUNCIÓN POST (Crear tarea) ---
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (newTaskText.trim() === "") return;

    // (POST) Manda el objeto a la colección "todos" en Firebase
    const docRef = await addDoc(todosCollectionRef, {
      text: newTaskText,
      completed: false
    });

    // Actualiza el estado local (la lista en pantalla)
    setTodos(prevTodos => [
      ...prevTodos, 
      { id: docRef.id, text: newTaskText, completed: false }
    ]);

    setNewTaskText("");
  };

  // --- FUNCIÓN PUT (Actualizar tarea) ---
  const handleToggleComplete = async (todo) => {
    const todoDocRef = doc(db, "todos", todo.id);

    // (PUT) Actualiza el campo "completed" al valor opuesto
    await updateDoc(todoDocRef, {
      completed: !todo.completed
    });

    // Actualiza el estado local
    setTodos(prevTodos => 
      prevTodos.map(t => 
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // --- FUNCIÓN DELETE (Borrar tarea) ---
  const handleDeleteTask = async (id) => {
    const todoDocRef = doc(db, "todos", id);

    // (DELETE) Borra el documento de Firebase
    await deleteDoc(todoDocRef);

    // Actualiza el estado local, filtrando la tarea borrada
    setTodos(prevTodos => prevTodos.filter(t => t.id !== id));
  };

  // --- RENDER (Lo que se ve en pantalla) ---
  return (
    <div className="app-container">
      <header>
        <h1>Mi TODO List con React y Firebase</h1>
      </header>

      {/* Formulario para POST */}
      <form className="todo-form" onSubmit={handleAddTask}>
        <input 
          type="text"
          placeholder="¿Qué necesitas hacer?"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      {/* Lista de Tareas (GET) */}
      <div className="todo-list">
        {isLoading ? (
          <p>Cargando tareas...</p>
        ) : (
          <ul>
            {todos.map(todo => (
              <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                
                {/* Checkbox para PUT (Actualizar) */}
                <input 
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo)}
                />
                
                <span className="todo-text">{todo.text}</span>
                
                {/* Botón para DELETE */}
                <button 
                  className="delete-btn"
                  onClick={() => handleDeleteTask(todo.id)}
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;