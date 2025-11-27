import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all'); // all, completed, pending

  useEffect(() => {
    // Récupérer les tâches depuis le backend
    axios.get('http://localhost:5000/tasks')
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.error('Erreur lors de la récupération des tâches:', error);
      });
  }, []);

  const handleAddTask = () => {
    if (newTask.trim()) {
      // Envoyer la nouvelle tâche au backend
      axios.post('http://localhost:5000/tasks', { title: newTask })
        .then((response) => {
          setTasks([...tasks, response.data]);
          setNewTask('');
        })
        .catch((error) => {
          console.error('Erreur lors de l\'ajout de la tâche:', error);
        });
    }
  };

  const handleToggleTask = (id, completed) => {
    // Marquer la tâche comme complétée ou non
    axios.put(`http://localhost:5000/tasks/${id}`, { completed: !completed })
      .then((response) => {
        setTasks(tasks.map((task) => 
          task._id === id ? response.data : task
        ));
      })
      .catch((error) => {
        console.error('Erreur lors de la mise à jour de la tâche:', error);
      });
  };

  const handleDeleteTask = (id) => {
    // Supprimer la tâche
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(() => {
        setTasks(tasks.filter((task) => task._id !== id));
      })
      .catch((error) => {
        console.error('Erreur lors de la suppression de la tâche:', error);
      });
  };

  // Filtrer les tâches selon le statut
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Liste des tâches</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Ajouter une tâche"
          onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
          style={{ padding: '8px', marginRight: '10px', width: '70%' }}
        />
        <button onClick={handleAddTask} style={{ padding: '8px 16px' }}>
          Ajouter
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '15px' }}>
          <input
            type="radio"
            value="all"
            checked={filter === 'all'}
            onChange={(e) => setFilter(e.target.value)}
          />
          Toutes les tâches
        </label>
        <label style={{ marginRight: '15px' }}>
          <input
            type="radio"
            value="pending"
            checked={filter === 'pending'}
            onChange={(e) => setFilter(e.target.value)}
          />
          Non terminées
        </label>
        <label>
          <input
            type="radio"
            value="completed"
            checked={filter === 'completed'}
            onChange={(e) => setFilter(e.target.value)}
          />
          Terminées
        </label>
      </div>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {filteredTasks.length === 0 ? (
          <p>Aucune tâche à afficher</p>
        ) : (
          filteredTasks.map((task) => (
            <li
              key={task._id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px',
                marginBottom: '10px',
                backgroundColor: '#f5f5f5',
                borderRadius: '5px',
              }}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task._id, task.completed)}
                style={{ marginRight: '10px' }}
              />
              <span
                style={{
                  flex: 1,
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? '#999' : '#000',
                }}
              >
                {task.title}
              </span>
              <button
                onClick={() => handleDeleteTask(task._id)}
                style={{
                  backgroundColor: '#ff4444',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                Supprimer
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
