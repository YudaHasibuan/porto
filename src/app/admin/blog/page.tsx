import { getPosts } from '@/app/actions/blog';
import BlogManager from '@/components/admin/BlogManager';

export const dynamic = 'force-dynamic';

export default async function AdminBlogPage() {
  const posts = await getPosts();

  return (
    <div style={{ padding: '0 0 40px' }}>
      <BlogManager initialPosts={posts} />
    </div>
  );
}
