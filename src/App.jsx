import { useEffect, useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const handleSubmit = () => {
    if (!taskInput.trim()) return

    if (editId) {
      const updatedTasks = tasks.map((task) =>
        task.id === editId
          ? { ...task, text: taskInput }
          : task
      )

      setTasks(updatedTasks)
      setEditId(null)
    } else {
      const newTask = {
        id: Date.now(),
        text: taskInput,
        completed: false,
      }

      setTasks([newTask, ...tasks])
    }

    setTaskInput('')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const editTask = (task) => {
    setTaskInput(task.text)
    setEditId(task.id)
  }

  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )

    setTasks(updatedTasks)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center mb-6">
          Task Manager
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Enter a task"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none"
          />

          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            {editId ? 'Update' : 'Add'}
          </button>
        </div>

        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">
            No tasks available
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between bg-gray-50 border rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                  />

                  <span
                    className={
                      task.completed
                        ? 'line-through text-gray-400'
                        : ''
                    }
                  >
                    {task.text}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => editTask(task)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App