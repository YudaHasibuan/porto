import { getSkills } from '@/app/actions/skill';
import SkillManager from '@/components/admin/SkillManager';

export const dynamic = 'force-dynamic';

export default async function AdminSkillsPage() {
  const skills = await getSkills();

  return (
    <div style={{ padding: '0 0 40px' }}>
      <SkillManager initialSkills={skills} />
    </div>
  );
}
