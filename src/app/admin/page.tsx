import { prisma } from '@/lib/prisma';
import DashboardOverview from '@/components/admin/DashboardOverview';

async function getStats() {
  const [projectCount, messageCount, experienceCount, recentMessages, recentProjects] = await Promise.all([
    prisma.project.count(),
    prisma.message.count({ where: { isRead: false } }),
    prisma.experience.count(),
    prisma.message.findMany({ take: 3, orderBy: { createdAt: 'desc' } }),
    prisma.project.findMany({ take: 3, orderBy: { createdAt: 'desc' } }),
  ]);

  return {
    stats: [
      { name: 'Total Projects', value: projectCount.toString(), type: 'projects', href: '/admin/projects', color: 'blue' },
      { name: 'Total Experience', value: experienceCount.toString(), type: 'experience', href: '/admin/experience', color: 'purple' },
      { name: 'Unread Messages', value: messageCount.toString(), type: 'messages', href: '/admin/messages', color: 'green' },
    ],
    recentMessages,
    recentProjects
  };
}

export default async function AdminDashboard() {
  const { stats, recentMessages, recentProjects } = await getStats();

  return (
    <DashboardOverview 
      stats={stats} 
      recentMessages={recentMessages} 
      recentProjects={recentProjects} 
    />
  );
}
