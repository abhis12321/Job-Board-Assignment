import { useMutation } from "@tanstack/react-query";

export const useMutationHandler = (mutationFn, options = {}) => {
  return useMutation({
    mutationFn,
    onMutate: options?.onMutate,
    onSuccess: options.onSuccess,
    onError: options?.onError,
  });
};
