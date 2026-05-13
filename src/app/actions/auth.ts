'use server';

import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback_secret_key_123_abc');

export async function login(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  // 1. Special check for first-time setup or specified credentials
  let admin = await prisma.admin.findUnique({ where: { username: 'admin' } });
  
  if (!admin && username === 'admin' && password === 'admin123') {
    // Create initial admin if it doesn't exist
    const hashedPassword = await bcrypt.hash('admin123', 10);
    admin = await prisma.admin.create({
      data: { username: 'admin', password: hashedPassword }
    });
  }

  if (!admin) {
    return { success: false, error: 'Invalid credentials' };
  }

  // 2. Verify password
  const isValid = await bcrypt.compare(password, admin.password);
  if (!isValid) {
    return { success: false, error: 'Invalid credentials' };
  }

  // 3. Create Session (JWT)
  const token = await new SignJWT({ userId: admin.id, username: admin.username })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(SECRET_KEY);

  // 4. Set Cookie
  const cookieStore = await cookies();
  cookieStore.set('admin_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24, // 24 hours
    path: '/',
  });

  return { success: true };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
  redirect('/admin/login');
}

export async function verifySession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_session')?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload;
  } catch (error) {
    return null;
  }
}
