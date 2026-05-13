'use client';

import { useState, useRef } from 'react';
import { Plus, Edit2, Trash2, X, FileText, Image as ImageIcon, Upload, Check, Globe, Eye, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { addPost, updatePost, deletePost } from '@/app/actions/blog';

type Post = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string | null;
  category: string;
  imageUrl?: string | null;
  published: boolean;
  createdAt: Date;
};

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  padding: '10px 14px',
  fontSize: 13,
  color: '#e2e8f0',
  outline: 'none',
  boxSizing: 'border-box' as const,
  fontFamily: 'inherit',
};

const labelStyle = {
  display: 'block',
  fontSize: 11,
  fontWeight: 600,
  color: '#475569',
  marginBottom: 6,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
};

export default function BlogManager({ initialPosts }: { initialPosts: Post[] }) {
  const router = useRouter();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [published, setPublished] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      formData.append('published', published.toString());
      
      if (editingPost?.imageUrl) {
        formData.append('existingImageUrl', editingPost.imageUrl);
      }

      const result = editingPost
        ? await updatePost(editingPost.id, formData)
        : await addPost(formData);
      
      if (result.success) {
        handleCancel();
        router.refresh();
      } else {
        alert(result.error || 'Something went wrong');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving post');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setImagePreview(post.imageUrl || null);
    setPublished(post.published);
    setIsFormOpen(true);
    setTimeout(() => {
      if (formRef.current) {
        const f = formRef.current;
        (f.elements.namedItem('title') as HTMLInputElement).value = post.title || '';
        (f.elements.namedItem('category') as HTMLInputElement).value = post.category || '';
        (f.elements.namedItem('excerpt') as HTMLTextAreaElement).value = post.excerpt || '';
        (f.elements.namedItem('content') as HTMLTextAreaElement).value = post.content || '';
      }
    }, 0);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingPost(null);
    setImagePreview(null);
    setPublished(false);
    formRef.current?.reset();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this article?')) {
      await deletePost(id);
      router.refresh();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc', margin: 0 }}>Articles & Blog</h1>
          <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 0' }}>Write and manage your professional articles.</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={() => setIsFormOpen(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '10px 18px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              background: '#2563eb', color: '#fff', border: 'none'
            }}
          >
            <Plus size={16} /> New Article
          </button>
        )}
      </div>

      {isFormOpen ? (
        /* FULL SCREEN EDITOR STYLE */
        <div style={{ background: '#0d0d10', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button onClick={handleCancel} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 13 }}>
              <ArrowLeft size={16} /> Back to list
            </button>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div 
                onClick={() => setPublished(!published)}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
                  padding: '6px 12px', borderRadius: 20, background: published ? 'rgba(52,211,153,0.1)' : 'rgba(255,255,255,0.05)',
                  border: published ? '1px solid rgba(52,211,153,0.2)' : '1px solid rgba(255,255,255,0.1)',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: published ? '#34d399' : '#475569' }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: published ? '#34d399' : '#64748b' }}>
                  {published ? 'Published' : 'Draft'}
                </span>
              </div>
              <button 
                onClick={() => formRef.current?.requestSubmit()}
                disabled={isSubmitting}
                style={{ padding: '8px 20px', borderRadius: 8, background: '#2563eb', color: '#fff', border: 'none', fontWeight: 700, fontSize: 13, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
              >
                {isSubmitting ? 'Saving...' : 'Save Article'}
              </button>
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} style={{ padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 40 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <input 
                  name="title" 
                  required 
                  placeholder="Article Title..." 
                  style={{ background: 'none', border: 'none', fontSize: 32, fontWeight: 800, color: '#f8fafc', outline: 'none', width: '100%', padding: 0 }}
                />
                
                <div>
                  <label style={labelStyle}>Excerpt / Summary</label>
                  <textarea 
                    name="excerpt" 
                    rows={2} 
                    placeholder="Brief summary for the list view..." 
                    style={{ ...inputStyle, fontSize: 14, background: 'rgba(255,255,255,0.02)' }} 
                  />
                </div>

                <div>
                  <label style={labelStyle}>Content (Markdown)</label>
                  <textarea 
                    name="content" 
                    required 
                    rows={15} 
                    placeholder="Write your article here..." 
                    style={{ ...inputStyle, fontSize: 15, lineHeight: 1.7, background: 'none', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, padding: 20, minHeight: 400 }} 
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <label style={labelStyle}>Cover Image</label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      width: '100%', aspectRatio: '16/10', borderRadius: 12, border: '1px dashed rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', overflow: 'hidden', position: 'relative'
                    }}
                  >
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ textAlign: 'center' }}>
                        <ImageIcon size={24} style={{ color: '#1e293b', marginBottom: 8 }} />
                        <p style={{ fontSize: 11, color: '#475569' }}>Upload Cover</p>
                      </div>
                    )}
                  </div>
                  <input type="file" name="imageFile" ref={fileInputRef} onChange={handleFileChange} accept="image/*" style={{ display: 'none' }} />
                </div>

                <div>
                  <label style={labelStyle}>Category</label>
                  <input name="category" required placeholder="e.g. Technology" style={inputStyle} />
                </div>
              </div>
            </div>
          </form>
        </div>
      ) : (
        /* TABLE LIST VIEW */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {initialPosts.length === 0 ? (
            <div style={{ gridColumn: '1/-1', padding: '100px 20px', textAlign: 'center', background: '#0d0d10', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
              <FileText size={48} style={{ color: '#1e293b', margin: '0 auto 16px' }} />
              <p style={{ fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>No articles yet</p>
              <p style={{ fontSize: 13, color: '#475569', marginTop: 8 }}>Click "New Article" to start writing your first story.</p>
            </div>
          ) : (
            initialPosts.map((post) => (
              <div key={post.id} style={{ 
                background: '#0d0d10', borderRadius: 16, border: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden',
                display: 'flex', flexDirection: 'column'
              }}>
                <div style={{ aspectRatio: '16/9', background: 'rgba(255,255,255,0.02)', position: 'relative' }}>
                  {post.imageUrl ? (
                    <img src={post.imageUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FileText size={24} style={{ color: '#1e293b' }} />
                    </div>
                  )}
                  <div style={{ position: 'absolute', top: 12, right: 12, padding: '4px 10px', borderRadius: 20, background: post.published ? 'rgba(52,211,153,0.9)' : 'rgba(0,0,0,0.6)', fontSize: 10, fontWeight: 700, color: '#fff', backdropFilter: 'blur(4px)' }}>
                    {post.published ? 'PUBLISHED' : 'DRAFT'}
                  </div>
                </div>
                <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>{post.category}</span>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f8fafc', marginBottom: 10, lineHeight: 1.4 }}>{post.title}</h3>
                  <p style={{ fontSize: 13, color: '#64748b', marginBottom: 20, lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {post.excerpt || 'No summary provided.'}
                  </p>
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ fontSize: 11, color: '#334155' }}>
                      {new Date(post.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEdit(post)} style={{ padding: 8, borderRadius: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: '#94a3b8', cursor: 'pointer' }}>
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(post.id)} style={{ padding: 8, borderRadius: 8, background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.1)', color: '#f87171', cursor: 'pointer' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
