
'use client';
import { useState } from "react";
import { supabase, FAKE_USER_ID } from "./supabaseClient";

export default function CreateProjectForm({ projects, setProjects }: any) {
  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim() || !clientName.trim() || !deadline) return;

    setLoading(true);

    // Insert new project into Supabase
    const { data, error } = await supabase
      .from("projects")
      .insert([
        {
          title,
          client_name: clientName,
          deadline,
          user_id: FAKE_USER_ID, 
        },
      ])
      .select(); 

    if (error) {
      console.error("Error creating project:", error.message);
      setLoading(false);
      return;
    }

    const newProject = data?.[0];
    if (newProject) {
      setProjects([{ ...newProject, tasks: [] }, ...projects]);
      setTitle("");
      setClientName("");
      setDeadline("");
    }

    setLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Project Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Project Title
        </label>
        <input
          type="text"
          placeholder="Enter project title"
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 
                     placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
        />
      </div>

      {/* Client Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Client Name
        </label>
        <input
          type="text"
          placeholder="Enter client name"
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 
                     placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          disabled={loading}
        />
      </div>

      {/* Deadline */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Deadline
        </label>
        <input
          type="date"
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 
                     shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className="pt-2">
        <button
          onClick={handleCreate}
          disabled={loading}
          className="w-full sm:w-auto rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white 
                     shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Project"}
        </button>
      </div>
    </div>
  );
}
