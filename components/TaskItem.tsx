'use client';
import { supabase } from "./supabaseClient";

export default function TaskItem({ task, project, projects, setProjects }: any) {
  const handleStatusChange = async (e: any) => {
    const newStatus = e.target.value;

    // Update task status in Supabase
    const { error } = await supabase
      .from("tasks")
      .update({ status: newStatus })
      .eq("id", task.id);

    if (error) {
      console.error("Error updating task status:", error.message);
      return;
    }

    const updatedProjects = projects.map((p: any) => {
      if (p.id === project.id) {
        return {
          ...p,
          tasks: p.tasks.map((t: any) =>
            t.id === task.id ? { ...t, status: newStatus } : t
          ),
        };
      }
      return p;
    });

    setProjects(updatedProjects);
  };

  const statusStyles: Record<string, string> = {
    todo: "bg-gray-100 text-gray-700 border-gray-200",
    "in-progress": "bg-yellow-100 text-yellow-800 border-yellow-200",
    done: "bg-green-100 text-green-700 border-green-200",
  };

  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm hover:shadow-md transition">
      {/* Task Name */}
      <span className="text-gray-800 font-medium text-sm truncate">
        {task.name}
      </span>

      {/* Status Selector */}
      <select
        value={task.status}
        onChange={handleStatusChange}
        className={`ml-3 text-sm font-medium rounded-lg px-3 py-1.5 border transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 ${statusStyles[task.status]}`}
      >
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  );
}
