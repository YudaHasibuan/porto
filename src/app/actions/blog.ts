'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function getPosts() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { slug }
    });
    return post;
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

async function saveFile(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const uploadDir = path.join(process.cwd(), 'public', 'blog');
  
  try {
    await fs.access(uploadDir);
  } catch {
    await fs.mkdir(uploadDir, { recursive: true });
  }

  const fileName = `${uuidv4()}-${file.name.replace(/\s+/g, '-')}`;
  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, buffer);
  
  return `/blog/${fileName}`;
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim() + '-' + Math.random().toString(36).substring(2, 7);
}

export async function addPost(formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const excerpt = formData.get('excerpt') as string;
    const content = formData.get('content') as string;
    const published = formData.get('published') === 'true';
    const imageFile = formData.get('imageFile') as File;

    if (!title || !content) {
      throw new Error('Title and content are required');
    }

    let imageUrl = '';
    if (imageFile && imageFile.size > 0) {
      imageUrl = await saveFile(imageFile);
    }

    const slug = generateSlug(title);

    await prisma.post.create({
      data: {
        title,
        slug,
        category,
        excerpt,
        content,
        imageUrl,
        published,
      }
    });

    revalidatePath('/admin/blog');
    revalidatePath('/blog');
    return { success: true };
  } catch (error) {
    console.error('Error adding post:', error);
    return { success: false, error: 'Failed to create post' };
  }
}

export async function updatePost(id: string, formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const excerpt = formData.get('excerpt') as string;
    const content = formData.get('content') as string;
    const published = formData.get('published') === 'true';
    const imageFile = formData.get('imageFile') as File;
    const existingImageUrl = formData.get('existingImageUrl') as string;

    let imageUrl = existingImageUrl;
    if (imageFile && imageFile.size > 0) {
      imageUrl = await saveFile(imageFile);
    }

    await prisma.post.update({
      where: { id },
      data: {
        title,
        category,
        excerpt,
        content,
        imageUrl,
        published,
      }
    });

    revalidatePath('/admin/blog');
    revalidatePath('/blog');
    return { success: true };
  } catch (error) {
    console.error('Error updating post:', error);
    return { success: false, error: 'Failed to update post' };
  }
}

export async function deletePost(id: string) {
  try {
    await prisma.post.delete({
      where: { id }
    });
    
    revalidatePath('/admin/blog');
    revalidatePath('/blog');
    return { success: true };
  } catch (error) {
    console.error('Error deleting post:', error);
    return { success: false, error: 'Failed to delete post' };
  }
}
