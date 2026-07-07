'use server';
import prisma from "@/lib/prisma";

export async function createNote(title: string , content: string) {
    const note = await prisma.note.create({
      data: {
        title,
        content,
        userId: 1,
      },
    });
    return note;
  }