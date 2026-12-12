import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Item } from "@/data/items/schema"
import { useState } from "react"
import { statuses, labels } from "@/data/items/data"
import { useQueryClient, useMutation } from "@tanstack/react-query"
import { updateItem } from "@/clients/items/api"
import { Spinner } from "../ui/spinner"
import { toast } from "@/components/ui/toast"

export type ListItemDialogProps = {
  item: Item
  isOpen: boolean
  onOpenChange: (e: boolean) => void
}

export default function ListItemDialog({
  item,
  isOpen,
  onOpenChange,
}: ListItemDialogProps) {
  const [title, setTitle] = useState<string>(item.title)
  const [description, setDescription] = useState<string>(item.description)
  const [status, setStatus] = useState<string>(item.status)
  const [label, setLabel] = useState<string>(item.label)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: () => {
      return updateItem(item.id, { title, description, status, label })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["items"] })
      onOpenChange(false)
    },
  })

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!mutation.isPending) {
          onOpenChange(open)
        }
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (mutation.isSuccess) {
            onOpenChange(false)
          }
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit item</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="title-1">Title</Label>
              <Input
                id="title-1"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={mutation.isPending}
              />
            </Field>
            <Field>
              <Label htmlFor="description-1">Description</Label>
              <Textarea
                id="description-1"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={mutation.isPending}
              />
            </Field>
            <Field>
              <Label htmlFor="status-1">Status</Label>
              <Select
                items={statuses}
                value={status}
                onValueChange={(e) => {
                  if (e) {
                    setStatus(e)
                  }
                }}
                disabled={mutation.isPending}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Status</SelectLabel>
                    {statuses.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <Label htmlFor="label-1">Label</Label>
              <Select
                items={labels}
                value={label}
                onValueChange={(e) => {
                  if (e) {
                    setLabel(e)
                  }
                }}
                disabled={mutation.isPending}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Label</SelectLabel>
                    {labels.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button
              type="submit"
              disabled={mutation.isPending}
              onClick={() => {
                const promise = mutation.mutateAsync()
                toast.promise(promise, {
                  loading: "Updating item...",
                  success: "Successfully updated item!",
                  error: "Failed to update item.",
                })
              }}
            >
              {mutation.isPending ? <Spinner /> : "Save changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
