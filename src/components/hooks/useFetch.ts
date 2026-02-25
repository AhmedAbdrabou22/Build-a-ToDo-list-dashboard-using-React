import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Task } from "../../types/task.types";

interface UseFetchProps {
  queryKey: string[];
  endpoint: string;
}

export const useFetch = ({ queryKey, endpoint }: UseFetchProps) => {
  const fetchTasks = async (): Promise<Task[]> => {
    const { data } = await axios.get<Task[]>(endpoint);
    return data;
  };

  const { data, isLoading, error, isError } = useQuery({
    queryKey,
    queryFn: fetchTasks,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  return { data, isLoading, error, isError };
};
