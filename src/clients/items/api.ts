import { z } from "zod"

import {
  type Item,
  itemSchema,
  type ItemCreate,
  itemCreateSchema,
  type ItemUpdate,
  itemUpdateSchema,
} from "@/data/items/schema"
import { faker } from "@faker-js/faker"

import { statuses, labels } from "@/data/items/data"

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const items = Array.from({ length: 100 }, () => ({
  id: `ITEM-${faker.number.int({ min: 1000, max: 9999 })}`,
  title: faker.hacker.phrase().replace(/^./, (letter) => letter.toUpperCase()),
  description: faker.hacker
    .phrase()
    .replace(/^./, (letter) => letter.toUpperCase()),
  status: faker.helpers.arrayElement(statuses).value,
  listId: `LIST-${faker.number.int({ min: 1000, max: 9999 })}`,
  label: faker.helpers.arrayElement(labels).value,
  updatedAt: faker.date.past(),
}))

export async function getItems() {
  return z
    .array(itemSchema)
    .parse(items)
    .toSorted((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
}

export async function createItem(item: ItemCreate): Promise<Item> {
  const newItem = itemSchema.parse({
    ...itemCreateSchema.parse(item),
    id: `ITEM-${faker.number.int({ min: 1000, max: 9999 })}`,
    updatedAt: Date.now(),
  })
  items.push(newItem)
  return newItem
}

export async function updateItem(
  id: string,
  item: ItemUpdate
): Promise<Item | null> {
  await sleep(1000)
  const index = items.findIndex((i) => i.id === id)
  if (index === -1) return null
  const updatedItem = itemSchema.parse({
    ...items[index],
    ...itemUpdateSchema.parse(item),
    updatedAt: new Date(),
  })
  items[index] = updatedItem
  return updatedItem
}

export async function deleteItem(id: string): Promise<boolean> {
  const index = items.findIndex((i) => i.id === id)
  if (index === -1) return false
  items.splice(index, 1)
  return true
}

export async function getLabels() {}
