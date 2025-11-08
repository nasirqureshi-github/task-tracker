'use client';
import TaskItem from "./TaskItem";

export default function TaskList({ project, projects, setProjects }: any) {
  const tasks = project.tasks || [];

  return (
    <div className="mt-4 space-y-3">
      {tasks.length > 0 ? (
        tasks.map((task: any) => (
          <TaskItem
            key={task.id}
            task={task}
            project={project}
            projects={projects}
            setProjects={setProjects}
          />
        ))
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 py-8 text-center">
          <p className="text-sm text-gray-500">No tasks yet. Add a new one below.</p>
        </div>
      )}
    </div>
  );
}
