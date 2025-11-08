
'use client';
import { useState, useEffect } from "react";
import ProjectList from "@/components/ProjectList";
import CreateProjectForm from "@/components/CreateProjectForm";
import { supabase, FAKE_USER_ID } from "@/components/supabaseClient";

export default function HomePage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("user_id", FAKE_USER_ID)
      .order("inserted_at", { ascending: false });

    if (error) {
      console.error("Error loading projects:", error.message);
      setLoading(false);
      return;
    }

    const projectsWithTasks = (data || []).map(p => ({ ...p, tasks: [] }));
    setProjects(projectsWithTasks);
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            Accounting Projects
          </h1>
          <p className="text-gray-500 text-sm">
            Manage and track your accounting tasks efficiently.
          </p>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition hover:shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 border-b border-gray-100 pb-2">
            Create a New Project
          </h2>
          <CreateProjectForm projects={projects} setProjects={setProjects} />
        </div>

        {/* Project List Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition hover:shadow-md">
          <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-2">
            <h2 className="text-lg font-semibold text-gray-700">
              Active Projects
            </h2>
          </div>
          <ProjectList projects={projects} setProjects={setProjects} loading={loading} />
        </div>
      </div>
    </div>
  );
}
