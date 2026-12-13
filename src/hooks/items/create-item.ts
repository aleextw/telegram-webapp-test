import { useMutation } from "@tanstack/react-query"
import { createItem } from "@/clients/items/api"
import { type Item, type ItemCreate } from "@/data/items/schema"
import { faker } from "@faker-js/faker"

export default function useUpdateItem() {
  const mutation = useMutation({
    mutationFn: ({ itemCreate }: { itemCreate: ItemCreate }) =>
      createItem(itemCreate),

    onMutate: async ({ itemCreate }, context) => {
      await context.client.cancelQueries({
        queryKey: ["items"],
      })

      // Snapshot the existing list
      const previousItems = context.client.getQueryData<Item[]>(["items"])

      // Update the matching item
      context.client.setQueryData<Item[]>(["items"], (old) =>
        [
          ...(old ?? []),
          {
            ...itemCreate,
            id: `ITEM-${faker.number.int({ min: 1000, max: 9999 })}`,
            updatedAt: new Date(),
          },
        ].toSorted((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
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
