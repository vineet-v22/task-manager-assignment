import { useEffect, useState } from "react";
import api from "../api/client";
import { getErrorMessage } from "../api/errors";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/Alert";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/api/v1/tasks");
      setTasks(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const flashSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(""), 2500);
  };

  const handleCreate = async (form) => {
    setError("");
    try {
      await api.post("/api/v1/tasks", form);
      setShowForm(false);
      flashSuccess("Task created successfully");
      fetchTasks();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleUpdate = async (form) => {
    setError("");
    try {
      await api.put(`/api/v1/tasks/${editingTask.id}`, form);
      setEditingTask(null);
      flashSuccess("Task updated successfully");
      fetchTasks();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDelete = async (taskId) => {
    setError("");
    try {
      await api.delete(`/api/v1/tasks/${taskId}`);
      flashSuccess("Task deleted");
      fetchTasks();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">Task Dashboard</h1>
            <p className="text-xs text-slate-500">
              Logged in as {user?.name} ({user?.role})
            </p>
          </div>
          <button
            onClick={logout}
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        <Alert type="error" message={error} />
        <Alert type="success" message={success} />

        {editingTask ? (
          <div className="mb-6">
            <h2 className="text-sm font-medium text-slate-700 mb-2">Edit task</h2>
            <TaskForm
              initialTask={editingTask}
              onSubmit={handleUpdate}
              onCancel={() => setEditingTask(null)}
            />
          </div>
        ) : showForm ? (
          <div className="mb-6">
            <h2 className="text-sm font-medium text-slate-700 mb-2">New task</h2>
            <TaskForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
          </div>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="mb-6 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-md transition"
          >
            + New task
          </button>
        )}

        {loading ? (
          <p className="text-sm text-slate-500">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-sm text-slate-500">No tasks yet. Create your first one above.</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={(t) => {
                  setEditingTask(t);
                  setShowForm(false);
                }}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
