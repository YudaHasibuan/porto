import { getPostBySlug } from '@/app/actions/blog';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import Link from 'next/link';
import './blog.css';

export const dynamic = 'force-dynamic';

export default async function BlogPostDetail({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post || !post.published) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <article className="max-w-4xl mx-auto px-6">
          
          {/* Back Button */}
          <Link href="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 text-sm font-medium group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Articles
          </Link>

          {/* Post Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6 text-[11px] text-slate-500 uppercase tracking-widest font-bold">
              <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-500 border border-blue-600/20">
                {post.category}
              </span>
              <div className="flex items-center gap-1.5 ml-4">
                <Calendar size={14} />
                {new Date(post.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
            </div>

            <h1 className="text-white text-4xl lg:text-6xl font-bold leading-tight mb-8">
              {post.title}
            </h1>

            <div className="flex items-center gap-3 py-6 border-y border-white/5">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">Y</div>
              <div>
                <p className="text-sm font-bold text-white leading-none mb-1">Yuda Hasibuan</p>
                <p className="text-xs text-slate-500">Author & Developer</p>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          {post.imageUrl && (
            <div className="mb-16 rounded-3xl overflow-hidden border border-white/5 aspect-video">
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Markdown Content */}
          <div className="blog-content">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          {/* Footer Tags */}
          <footer className="mt-20 pt-10 border-t border-white/5 flex flex-wrap gap-4 items-center">
             <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Tag size={16} />
                <span>Posted in: <span className="text-white font-medium">{post.category}</span></span>
             </div>
          </footer>

        </article>
      </main>

      <Footer />
    </div>
  );
}
