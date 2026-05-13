'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function getAbout() {
  try {
    let about = await prisma.about.findUnique({
      where: { id: 'singleton' }
    });
    
    if (!about) {
      about = await prisma.about.create({
        data: {
          id: 'singleton',
          title: 'Fullstack Developer & AI Enthusiast',
          bio: 'I build modern web applications with a focus on performance and user experience.',
        }
      });
    }
    
    return about;
  } catch (error) {
    console.error('Error fetching about data:', error);
    return null;
  }
}

async function saveFile(file: File, subfolder: string = 'uploads'): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const uploadDir = path.join(process.cwd(), 'public', subfolder);
  
  try {
    await fs.access(uploadDir);
  } catch {
    await fs.mkdir(uploadDir, { recursive: true });
  }

  const fileName = `${uuidv4()}-${file.name.replace(/\s+/g, '-')}`;
  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, buffer);
  
  return `/${subfolder}/${fileName}`;
}

export async function updateAbout(formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const bio = formData.get('bio') as string;
    
    const imageFile = formData.get('imageFile') as File;
    const existingImageUrl = formData.get('existingImageUrl') as string;
    
    const resumeFile = formData.get('resumeFile') as File;
    const existingResumeUrl = formData.get('existingResumeUrl') as string;

    let imageUrl = existingImageUrl;
    if (imageFile && imageFile.size > 0) {
      imageUrl = await saveFile(imageFile, 'uploads');
    }

    let resumeUrl = existingResumeUrl;
    if (resumeFile && resumeFile.size > 0) {
      resumeUrl = await saveFile(resumeFile, 'resumes');
    }

    await prisma.about.upsert({
      where: { id: 'singleton' },
      update: { title, bio, imageUrl, resumeUrl },
      create: { id: 'singleton', title, bio, imageUrl, resumeUrl }
    });

    revalidatePath('/admin/about');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Error updating about data:', error);
    return { success: false, error: 'Failed to update about data' };
  }
}
