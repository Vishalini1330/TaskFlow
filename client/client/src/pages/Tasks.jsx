import { useEffect, useState } from 'react';
import axios from 'axios';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/api/tasks');
    setTasks(res.data);
  };

  const addTask = async () => {
    await axios.post('http://localhost:5000/api/tasks', {
      title,
      description,
      status,
    });

    setTitle('');
    setDescription('');
    setStatus('pending');
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Tasks</h1>

      {/* CREATE */}
      <div className="mb-5">
        <input
          placeholder="Title"
          className="border p-2 mr-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Description"
          className="border p-2 mr-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="border p-2 mr-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button
          onClick={addTask}
          className="bg-green-500 text-white px-4 py-2"
        >
          Add Task
        </button>
      </div>

      {/* LIST */}
      {tasks.map((task) => (
        <div key={task._id} className="border p-4 mb-3 rounded">
          <h2 className="text-xl font-bold">{task.title}</h2>
          <p>{task.description}</p>

          <span className="block mt-1">
            Status: {task.status}
          </span>

          <button
            onClick={() => deleteTask(task._id)}
            className="bg-red-500 text-white px-3 py-1 mt-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Tasks;