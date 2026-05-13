import { getProjects } from '@/app/actions/project';
import ProjectManager from '@/components/admin/ProjectManager';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return <ProjectManager initialProjects={projects} />;
}
