import { getAbout } from '@/app/actions/about';
import AboutManager from '@/components/admin/AboutManager';

export const dynamic = 'force-dynamic';

export default async function AdminAboutPage() {
  const about = await getAbout();

  return (
    <div style={{ padding: '0 0 40px' }}>
      {about && <AboutManager initialData={about} />}
    </div>
  );
}
