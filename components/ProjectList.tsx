
'use client';
import ProjectItem from "./ProjectItem";

export default function ProjectList({ projects, setProjects, loading }: any) {
  return (
    <div className="space-y-5">
      {loading ? (
        <p className="text-gray-500 text-sm">Loading projects...</p>
      ) : projects.length > 0 ? (
        projects.map((project: any) => (
          <ProjectItem
            key={project.id}
            project={project}
            projects={projects}
            setProjects={setProjects}
          />
        ))
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-sm">
            No projects found. Create a new project to get started.
          </p>
        </div>
      )}
    </div>
  );
}
