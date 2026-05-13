import { getPosts } from '@/app/actions/blog';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const posts = await getPosts();
  const publishedPosts = posts.filter(p => p.published);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="section-container">
          
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <span className="text-blue-500 font-medium tracking-widest uppercase text-xs">Articles & Insights</span>
            <h1 className="text-white mt-4 text-4xl lg:text-5xl font-bold">The <span className="text-slate-500 italic font-serif font-light">Blog</span>.</h1>
            <p className="mt-6 text-slate-400">Thoughts, tutorials, and insights about AI, Software Engineering, and Digital Innovation.</p>
          </div>

          {publishedPosts.length === 0 ? (
            <div className="text-center py-20 bg-[#0d0d10] rounded-3xl border border-white/5">
              <p className="text-slate-500 italic">No articles published yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publishedPosts.map((post) => (
                <Link 
                  key={post.id} 
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col bg-[#0d0d10] border border-white/5 rounded-3xl overflow-hidden hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="aspect-video overflow-hidden bg-slate-900 relative">
                    {post.imageUrl ? (
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center opacity-20">
                         <span className="font-serif italic text-white text-4xl">Y.</span>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-blue-600/90 text-white text-[10px] font-bold tracking-widest uppercase backdrop-blur-md">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 mb-4 text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {new Date(post.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User size={12} />
                        Yuda H.
                      </div>
                    </div>
                    
                    <h2 className="text-white text-xl font-bold mb-4 leading-snug group-hover:text-blue-400 transition-colors">
                      {post.title}
                    </h2>
                    
                    <p className="text-slate-400 text-sm leading-relaxed mb-8 line-clamp-3">
                      {post.excerpt || 'Read the full article to learn more about this topic.'}
                    </p>
                    
                    <div className="mt-auto flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                      Read Full Story <ArrowRight size={14} className="text-blue-500" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
