import type { Task } from "../types/task.types";

export const filterTasks = (tasks: Task[], searchTerm: string): Task[] => {
  if (!searchTerm.trim()) return tasks;
  
  const lowercasedSearch = searchTerm.toLowerCase();
  return tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(lowercasedSearch) ||
      task.description.toLowerCase().includes(lowercasedSearch)
  );
};

export const paginateTasks = (
  tasks: Task[],
  currentPage: number,
  itemsPerPage: number
): Task[] => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return tasks.slice(startIndex, endIndex);
};