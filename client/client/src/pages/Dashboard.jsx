import { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [projectCount, setProjectCount] = useState(0);
  const [taskStats, setTaskStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const projectRes = await axios.get(
        'http://localhost:5000/api/projects'
      );

      const taskRes = await axios.get(
        'http://localhost:5000/api/tasks'
      );

      const projects = projectRes.data;
      const tasks = taskRes.data;

      const completedTasks = tasks.filter(
        (t) => t.status === 'completed'
      );

      const pendingTasks = tasks.filter(
        (t) => t.status === 'pending'
      );

      setProjectCount(projects.length);

      setTaskStats({
        total: tasks.length,
        completed: completedTasks.length,
        pending: pendingTasks.length,
      });

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-xl font-bold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Dashboard</h1>

      <div className="grid grid-cols-3 gap-5">
        <div className="bg-blue-500 text-white p-5 rounded">
          <h2 className="text-xl font-bold">Total Projects</h2>
          <p className="text-2xl">{projectCount}</p>
        </div>

        <div className="bg-green-500 text-white p-5 rounded">
          <h2 className="text-xl font-bold">Completed Tasks</h2>
          <p className="text-2xl">{taskStats.completed}</p>
        </div>

        <div className="bg-red-500 text-white p-5 rounded">
          <h2 className="text-xl font-bold">Pending Tasks</h2>
          <p className="text-2xl">{taskStats.pending}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;