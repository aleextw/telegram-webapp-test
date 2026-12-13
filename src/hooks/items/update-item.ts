import { useMutation } from "@tanstack/react-query"
import { updateItem } from "@/clients/items/api"
import { type Item, type ItemUpdate } from "@/data/items/schema"

export default function useUpdateItem() {
  const mutation = useMutation({
    mutationFn: ({ id, itemUpdate }: { id: string; itemUpdate: ItemUpdate }) =>
      updateItem(id, itemUpdate),

    onMutate: async ({ id, itemUpdate }, context) => {
      await context.client.cancelQueries({
        queryKey: ["items"],
      })

      // Snapshot the existing list
      const previousItems = context.client.getQueryData<Item[]>(["items"])

      // Update the matching item
      context.client.setQueryData<Item[]>(["items"], (old) =>
        old
          ?.map((item) =>
            item.id === id
              ? { ...item, itemUpdate, updatedAt: new Date() }
              : item
          )
          .toSorted((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      )

      return { previousItems }
    },

    onError: (_error, _variables, onMutateResult, context) => {
      // Roll back the optimistic update
      context.client.setQueryData(["items"], onMutateResult?.previousItems)
    },

    onSettled: (_data, _error, _variables, _result, context) => {
      // Reconcile with the server
      return context.client.invalidateQueries({
        queryKey: ["items"],
      })
    },
  })

  return mutation
}
