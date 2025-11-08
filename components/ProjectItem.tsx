
'use client';
import { useState, useEffect } from "react";
import TaskList from "./TaskList";
import AddTaskForm from "./AddTaskForm";
import { ChevronDown, ChevronUp, Calendar, User } from "lucide-react";
import { supabase } from "./supabaseClient";

export default function ProjectItem({ project, projects, setProjects }: any) {
  const [open, setOpen] = useState(false);
  const [loadingTasks, setLoadingTasks] = useState(false);

  // Load tasks
  useEffect(() => {
    if (open && (!project.tasks || project.tasks.length === 0)) {
      loadTasks();
    }

  }, [open]);

  const loadTasks = async () => {
    setLoadingTasks(true);
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("project_id", project.id)
      .order("inserted_at", { ascending: true });

    if (error) {
      console.error("Error loading tasks:", error.message);
      setLoadingTasks(false);
      return;
    }

    // Update tasks 
    const updatedProjects = projects.map((p: any) =>
      p.id === project.id ? { ...p, tasks: data || [] } : p
    );
    setProjects(updatedProjects);
    setLoadingTasks(false);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      {/* Header */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between p-5 cursor-pointer select-none"
      >
        <div>
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            {project.title}
          </h2>
          <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4 text-gray-400" />
              <span>{project.client_name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{project.deadline}</span>
            </div>
          </div>
        </div>

        <div className="text-gray-500 hover:text-gray-700 transition">
          {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </div>

      {/* Expanded Section */}
      {open && (
        <div className="border-t border-gray-100 bg-gray-50 px-5 py-4 rounded-b-2xl">
          {loadingTasks ? (
            <p className="text-gray-500 text-sm">Loading tasks...</p>
          ) : (
            <>
              <TaskList project={project} projects={projects} setProjects={setProjects} />
              <AddTaskForm project={project} projects={projects} setProjects={setProjects} />
            </>
          )}
        </div>
      )}
    </div>
  );
}
