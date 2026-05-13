import { getMessages } from '@/app/actions/message';
import MessageManager from '@/components/admin/MessageManager';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return <MessageManager initialMessages={messages as any} />;
}
