'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function getProjects() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return projects;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

async function saveFile(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  
  // Create uploads directory if it doesn't exist
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  try {
    await fs.access(uploadDir);
  } catch {
    await fs.mkdir(uploadDir, { recursive: true });
  }

  const fileName = `${uuidv4()}-${file.name.replace(/\s+/g, '-')}`;
  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, buffer);
  
  return `/uploads/${fileName}`;
}

export async function addProject(formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const tech = formData.get('tech') as string;
    const description = formData.get('description') as string;
    const link = formData.get('link') as string;
    const github = formData.get('github') as string;
    const imageFile = formData.get('imageFile') as File;

    if (!title || !category || !tech) {
      throw new Error('Missing required fields');
    }

    let imageUrl = '';
    if (imageFile && imageFile.size > 0) {
      imageUrl = await saveFile(imageFile);
    }

    await prisma.project.create({
      data: {
        title,
        category,
        tech,
        description,
        link,
        github,
        imageUrl,
      }
    });

    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return { success: true };
  } catch (error) {
    console.error('Error adding project:', error);
    return { success: false, error: 'Failed to add project' };
  }
}

export async function updateProject(id: string, formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const tech = formData.get('tech') as string;
    const description = formData.get('description') as string;
    const link = formData.get('link') as string;
    const github = formData.get('github') as string;
    const imageFile = formData.get('imageFile') as File;
    const existingImageUrl = formData.get('existingImageUrl') as string;

    if (!title || !category || !tech) {
      throw new Error('Missing required fields');
    }

    let imageUrl = existingImageUrl;
    if (imageFile && imageFile.size > 0) {
      imageUrl = await saveFile(imageFile);
    }

    await prisma.project.update({
      where: { id },
      data: {
        title,
        category,
        tech,
        description,
        link,
        github,
        imageUrl,
      }
    });

    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return { success: true };
  } catch (error) {
    console.error('Error updating project:', error);
    return { success: false, error: 'Failed to update project' };
  }
}

export async function deleteProject(id: string) {
  try {
    await prisma.project.delete({
      where: { id }
    });
    
    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return { success: true };
  } catch (error) {
    console.error('Error deleting project:', error);
    return { success: false, error: 'Failed to delete project' };
  }
}
