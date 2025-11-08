
'use client';
import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function AddTaskForm({ project, projects, setProjects }: any) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!name.trim()) return;

    setLoading(true);

    // Insert new task into Supabase
    const { data, error } = await supabase
      .from("tasks")
      .insert([{ project_id: project.id, name, status: "todo" }])
      .select(); 

    if (error) {
      console.error("Error adding task:", error.message);
      setLoading(false);
      return;
    }

    // Update local state
    const newTask = data?.[0]; 
    const updatedProjects = projects.map((p: any) =>
      p.id === project.id
        ? { ...p, tasks: [...(p.tasks || []), newTask] }
        : p
    );

    setProjects(updatedProjects);
    setName("");
    setLoading(false);
  };

  return (
    <div className="mt-4 flex items-center gap-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter new task..."
        className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 placeholder-gray-400 
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition"
        disabled={loading}
      />
      <button
        onClick={handleAdd}
        disabled={loading}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm 
                   hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Task"}
      </button>
    </div>
  );
}
