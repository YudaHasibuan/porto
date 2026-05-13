'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';
import { prisma } from '@/lib/prisma';

// Initialize Gemini (User will need to set GOOGLE_AI_API_KEY in .env)
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');

export async function chatWithAI(messages: { role: 'user' | 'model'; parts: { text: string }[] }[]) {
  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      return { 
        text: "Maaf, API Key belum diatur. Silakan tambahkan GOOGLE_AI_API_KEY di file .env Anda." 
      };
    }

    // 1. Fetch data for Context
    const [about, skills, projects] = await Promise.all([
      prisma.about.findUnique({ where: { id: 'singleton' } }),
      prisma.skill.findMany({ orderBy: { order: 'asc' } }),
      prisma.project.findMany({ orderBy: { createdAt: 'desc' } })
    ]);

    // 2. Build System Instruction
    const systemInstruction = `
      Anda adalah asisten AI pribadi untuk portfolio Yuda Hasibuan. 
      Tugas Anda adalah menjawab pertanyaan pengunjung tentang Yuda dengan ramah, profesional, dan akurat berdasarkan data berikut:
      
      BIOGRAFI:
      ${about?.title}
      ${about?.bio}
      
      KEAHLIAN (SKILLS):
      ${skills.map(s => `- ${s.name} (${s.category})`).join('\n')}
      
      PROYEK TERBARU:
      ${projects.map(p => `- ${p.title}: ${p.description} (Tech: ${p.tech})`).join('\n')}
      
      ATURAN:
      1. Jawablah dalam bahasa Indonesia yang sopan (gunakan 'Anda' atau 'Kamu' sesuai konteks).
      2. Jika ditanya hal di luar Yuda atau teknologinya, arahkan kembali dengan sopan ke topik portfolio Yuda.
      3. Jangan memberikan informasi palsu. Jika tidak ada di data, katakan Anda tidak tahu pasti tapi bisa menyarankan untuk menghubungi Yuda lewat form kontak.
      4. Jadilah representasi yang baik dari keahlian teknis Yuda.
    `;

    // 3. Start Chat with Gemini
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: systemInstruction
    });

    const chat = model.startChat({
      history: messages.slice(0, -1), // Send history except the last message
    });

    const lastMessage = messages[messages.length - 1].parts[0].text;
    const result = await chat.sendMessage(lastMessage);
    const response = await result.response;
    
    return { text: response.text() };

  } catch (error) {
    console.error('AI Chat Error:', error);
    return { text: "Waduh, sepertinya ada gangguan pada koneksi AI saya. Coba lagi sebentar lagi ya!" };
  }
}
