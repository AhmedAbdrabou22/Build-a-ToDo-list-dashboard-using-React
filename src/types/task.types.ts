export type TaskStatus = "Backlog" | "In Progress" | "Review" | "Done";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}
