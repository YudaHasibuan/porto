'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getExperiences() {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return experiences;
  } catch (error) {
    console.error('Error fetching experiences:', error);
    return [];
  }
}

export async function addExperience(formData: FormData) {
  try {
    const role = formData.get('role') as string;
    const company = formData.get('company') as string;
    const date = formData.get('date') as string;
    const description = formData.get('description') as string;

    if (!role || !company || !date || !description) {
      throw new Error('Missing required fields');
    }

    await prisma.experience.create({
      data: {
        role,
        company,
        date,
        description,
      }
    });

    revalidatePath('/admin/experience');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Error adding experience:', error);
    return { success: false, error: 'Failed to add experience' };
  }
}

export async function updateExperience(id: string, formData: FormData) {
  try {
    const role = formData.get('role') as string;
    const company = formData.get('company') as string;
    const date = formData.get('date') as string;
    const description = formData.get('description') as string;

    if (!role || !company || !date || !description) {
      throw new Error('Missing required fields');
    }

    await prisma.experience.update({
      where: { id },
      data: {
        role,
        company,
        date,
        description,
      }
    });

    revalidatePath('/admin/experience');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Error updating experience:', error);
    return { success: false, error: 'Failed to update experience' };
  }
}

export async function deleteExperience(id: string) {
  try {
    await prisma.experience.delete({
      where: { id }
    });
    
    revalidatePath('/admin/experience');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Error deleting experience:', error);
    return { success: false, error: 'Failed to delete experience' };
  }
}
