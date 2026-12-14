import { z } from "zod"

export const itemSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  status: z.string(),
  listId: z.string(),
  label: z.string(),
  updatedAt: z.date(),
})

export type Item = z.infer<typeof itemSchema>

export const itemCreateSchema = itemSchema.omit({ id: true, updatedAt: true })

export type ItemCreate = z.infer<typeof itemCreateSchema>

export const itemUpdateSchema = itemSchema
  .partial()
  .omit({ id: true, updatedAt: true })

export type ItemUpdate = z.infer<typeof itemUpdateSchema>

export const labelSchema = z.object({
  value: z.string(),
  label: z.string(),
  color: z.string(),
})

export type Label = z.infer<typeof labelSchema>

export const statusSchema = z.object({
  value: z.string(),
  label: z.string(),
  icon: z.string(),
  color: z.string(),
})

export type Status = z.infer<typeof statusSchema>
