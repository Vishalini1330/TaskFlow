import { useEffect, useState } from 'react';
import axios from 'axios';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const res = await axios.get('http://localhost:5000/api/projects');
    setProjects(res.data);
  };

  const addProject = async () => {
    await axios.post('http://localhost:5000/api/projects', {
      title,
      description,
    });

    setTitle('');
    setDescription('');
    fetchProjects();
  };

  const deleteProject = async (id) => {
    await axios.delete(`http://localhost:5000/api/projects/${id}`);
    fetchProjects();
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Projects</h1>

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

        <button
          onClick={addProject}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Add Project
        </button>
      </div>

      {/* LIST */}
      {projects.map((project) => (
        <div key={project._id} className="border p-4 mb-3 rounded">
          <h2 className="text-xl font-bold">{project.title}</h2>
          <p>{project.description}</p>

          <button
            onClick={() => deleteProject(project._id)}
            className="bg-red-500 text-white px-3 py-1 mt-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Projects;