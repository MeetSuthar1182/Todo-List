// Building TODO List
import './App.css'
import { useState } from 'react'

function App() {
  //primary use state for adding new task
  const [newTask, setNewTask] = useState('')
  const [addTask, setAddTask] = useState([]);

  //secondary use state for editing perticular task
  const [editTask, setEditTask] = useState(null);
  const [editText, setEditText] = useState('');
  //create todo function
  function addingTask() {
    setAddTask([...addTask, { id: addTask.length, name: newTask, completed: false }]);
    setNewTask('');
  }

  //delete todo function
  function deletingTask(id) {
    setAddTask(
      addTask.filter((tasks) => (tasks.id !== id))
    )
  }

  //edit todo function
  function editingTask(tasks) {
    setEditTask(tasks.id)
    setEditText(tasks.name)
  }

  //saving edited task function
  function savingTask(id) {
    const updateList = addTask.map((tasks) => {
      if (tasks.id === id) {
        return { ...tasks, name: editText }
      }
      return tasks;
    });
    setAddTask(updateList);
    setEditTask(null);
  }

  //toggle completed functionality
  function toggleComplete(id) {
    const updateList = addTask.map((tasks) => {
      if (tasks.id === id) {
        return { ...tasks, completed: true }
      }
      return tasks;
    });
    setAddTask(updateList)
  }
  return (
    <>
      <div className='todo-container'>

        <h1 className='todo-title'>Task Manager</h1>

        {/* input section */}
        <div className='input-section'>
          <input type="text" value={newTask} onChange={e => setNewTask(e.target.value)} className='todo-input' />
          <button onClick={addingTask} className='btn btn-add'>Add</button>
        </div>

        {/* //task list section */}
        <ul className='todo-list'>

          {
            addTask.map((tasks) => (
              <li key={tasks.id} className='todo-item'>{
                editTask === tasks.id ? (

                  <div className='edit-section'>
                    <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)} className='todo-input edit-input' />
                    <button onClick={() => savingTask(tasks.id)} className='btn btn-save'>Save</button>
                  </div>
                ) : (

                  <div className='view-section'>
                    <div className='task-content'>
                      <input type="checkbox" className='todo-checkbox' checked={tasks.completed || false} onChange={() => toggleComplete(tasks.id)} />
                      <span className={`task-text ${tasks.completed ? 'completed' : ''}`}>{tasks.name}</span>
                    </div>

                    <div className='task-actions'>
                      <button onClick={() => deletingTask(tasks.id)} className='btn btn-delete'>Delete</button>
                      <button onClick={() => editingTask(tasks)} className='btn btn-edit'>Edit</button>
                    </div>
                  </div>
                )
              }</li>
            ))
          }

        </ul>

      </div>
    </>
  )
}

export default App