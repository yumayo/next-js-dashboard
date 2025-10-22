'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getCounter() {
  let counter = await prisma.counter.findFirst()

  if (!counter) {
    counter = await prisma.counter.create({
      data: { value: 0 }
    })
  }

  return counter.value
}

export async function incrementCounter() {
  let counter = await prisma.counter.findFirst()

  if (!counter) {
    counter = await prisma.counter.create({
      data: { value: 1 }
    })
  } else {
    counter = await prisma.counter.update({
      where: { id: counter.id },
      data: { value: counter.value + 1 }
    })
  }

  revalidatePath('/counter')
  return counter.value
}

export async function decrementCounter() {
  let counter = await prisma.counter.findFirst()

  if (!counter) {
    counter = await prisma.counter.create({
      data: { value: -1 }
    })
  } else {
    counter = await prisma.counter.update({
      where: { id: counter.id },
      data: { value: counter.value - 1 }
    })
  }

  revalidatePath('/counter')
  return counter.value
}
