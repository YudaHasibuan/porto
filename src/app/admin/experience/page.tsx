import { getExperiences } from '@/app/actions/experience';
import ExperienceManager from '@/components/admin/ExperienceManager';

export const dynamic = 'force-dynamic';

export default async function AdminExperiencePage() {
  const experiences = await getExperiences();

  return <ExperienceManager initialExperiences={experiences} />;
}
