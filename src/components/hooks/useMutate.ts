import { useMutation } from "@tanstack/react-query";
import axios from "axios";

type UseMutateProps<TResponse, TRequest> = {
  endpoint: string;
  method?: "post" | "put" | "delete";
  onSuccess?: (data: TResponse) => void;
  onError?: (error: unknown) => void;
};

export function useMutate<TResponse, TRequest = unknown>({
  endpoint,
  method = "post",
  onSuccess,
  onError,
}: UseMutateProps<TResponse, TRequest>) {
  return useMutation<TResponse, unknown, TRequest>({
    mutationFn: async (values: TRequest) => {
      const idTask = (values as any)?.id;

      if (method === "delete") {
        if (idTask) {
          const { data } = await axios.delete(`${endpoint}/${idTask}`);
          return data as TResponse;
        }
        const { data } = await axios.delete(endpoint);
        return data as TResponse;
      }

      if ((method === "put" || method === "patch") && idTask) {
        const { data } = await axios({
          method,
          url: `${endpoint}/${idTask}`,
          data: values,
        });
        return data as TResponse;
      }

      const { data } = await axios({
        method,
        url: endpoint,
        data: method !== "delete" ? values : undefined,
      });
      return data as TResponse;
    },
    onSuccess,
    onError,
  });
}
