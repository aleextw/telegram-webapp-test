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
import type { Item, Label as LabelSchema, Status } from "@/data/items/schema"
import { useState } from "react"
import { Spinner } from "../ui/spinner"
import { toast } from "@/components/ui/toast"
import useUpdateItem from "@/hooks/items/update-item"
import useCreateItem from "@/hooks/items/create-item"
import { faker } from "@faker-js/faker"

type ListItemDialogProps = {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  labels: LabelSchema[]
  statuses: Status[]
} & (
  | {
      mode: "create"
      item?: never
    }
  | {
      mode: "edit"
      item: Item
    }
)

export default function ListItemDialog({
  mode,
  item,
  isOpen,
  onOpenChange,
  labels,
  statuses,
}: ListItemDialogProps) {
  const [title, setTitle] = useState<string>(item?.title ?? "")
  const [description, setDescription] = useState<string>(
    item?.description ?? ""
  )
  const [status, setStatus] = useState<string>(item?.status ?? "not started")
  const [label, setLabel] = useState<string>(item?.label ?? "")

  const updateMutation = useUpdateItem()
  const createMutation = useCreateItem()

  const isPending =
    (mode == "edit" && updateMutation.isPending) ||
    (mode == "create" && createMutation.isPending)

  async function submitForm() {
    if (mode == "edit") {
      const promise = updateMutation.mutateAsync({
        id: item!.id,
        itemUpdate: { title, description, status, label },
      })
      toast.promise(promise, {
        loading: "Updating item...",
        success: "Successfully updated item!",
        error: "Failed to update item.",
      })
      await promise
    } else {
      const promise = createMutation.mutateAsync({
        itemCreate: {
          title,
          description,
          status,
          label,
          listId: `LIST-${faker.number.int({ min: 1000, max: 9999 })}`,
        },
      })
      toast.promise(promise, {
        loading: "Creating item...",
        success: "Successfully created item!",
        error: "Failed to create item.",
      })
      await promise
    }

    onOpenChange(false)
    setTitle("")
    setDescription("")
    setStatus("not started")
    setLabel("")
  }

  const dialogTitle = mode == "edit" ? "Edit item" : "Create item"
  const submitLabel = mode == "edit" ? "Save changes" : "Submit"
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!isPending) {
          onOpenChange(open)
        }
      }}
    >
      <form>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{dialogTitle}</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="title-1">Title</Label>
              <Input
                id="title-1"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isPending}
              />
            </Field>
            <Field>
              <Label htmlFor="description-1">Description</Label>
              <Textarea
                id="description-1"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isPending}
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
                disabled={isPending}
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
                disabled={isPending}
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
            <Button type="submit" disabled={isPending} onClick={submitForm}>
              {isPending ? <Spinner /> : submitLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
