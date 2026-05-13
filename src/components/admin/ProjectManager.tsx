'use client';

import { useState, useRef } from 'react';
import { Plus, Edit2, Trash2, X, Globe, Code, FolderKanban, Image as ImageIcon, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { addProject, updateProject, deleteProject } from '@/app/actions/project';

type Project = {
  id: string;
  title: string;
  category: string;
  tech: string;
  description?: string | null;
  link?: string | null;
  github?: string | null;
  imageUrl?: string | null;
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
  position: 'relative' as const,
  zIndex: 30,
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

export default function ProjectManager({ initialProjects }: { initialProjects: Project[] }) {
  const router = useRouter();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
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
      
      // If editing, send existing image URL just in case no new file is uploaded
      if (editingProject?.imageUrl) {
        formData.append('existingImageUrl', editingProject.imageUrl);
      }

      const result = editingProject
        ? await updateProject(editingProject.id, formData)
        : await addProject(formData);
      
      if (result.success) {
        setIsFormOpen(false);
        setEditingProject(null);
        setImagePreview(null);
        formRef.current?.reset();
        router.refresh();
      } else {
        alert(result.error || 'Something went wrong');
      }
    } catch (err) {
      console.error('Submission error:', err);
      alert('Network error or server crash');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setImagePreview(project.imageUrl || null);
    setIsFormOpen(true);
    setTimeout(() => {
      if (formRef.current) {
        const f = formRef.current;
        (f.elements.namedItem('title') as HTMLInputElement).value = project.title || '';
        (f.elements.namedItem('category') as HTMLInputElement).value = project.category || '';
        (f.elements.namedItem('tech') as HTMLInputElement).value = project.tech || '';
        (f.elements.namedItem('description') as HTMLTextAreaElement).value = project.description || '';
        (f.elements.namedItem('link') as HTMLInputElement).value = project.link || '';
        (f.elements.namedItem('github') as HTMLInputElement).value = project.github || '';
      }
    }, 0);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingProject(null);
    setImagePreview(null);
    formRef.current?.reset();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this project? This cannot be undone.')) {
      const result = await deleteProject(id);
      if (!result.success) alert(result.error || 'Failed to delete');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>Projects</h1>
          <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 0' }}>Manage and showcase your portfolio work.</p>
        </div>
        <button
          onClick={() => isFormOpen ? handleCancel() : setIsFormOpen(true)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '9px 16px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
            border: isFormOpen ? '1px solid rgba(239,68,68,0.3)' : 'none',
            background: isFormOpen ? 'rgba(239,68,68,0.08)' : '#2563eb',
            color: isFormOpen ? '#f87171' : '#fff',
            transition: 'all 0.2s',
            position: 'relative',
            zIndex: 20,
          }}
        >
          {isFormOpen ? <><X size={14} style={{ pointerEvents: 'none' }} /> Cancel</> : <><Plus size={14} style={{ pointerEvents: 'none' }} /> Add Project</>}
        </button>
      </div>

      {/* FORM */}
      {isFormOpen && (
        <div style={{ background: '#0d0d10', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, overflow: 'hidden', position: 'relative', zIndex: 50 }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ padding: '5px', borderRadius: 6, background: editingProject ? 'rgba(59,130,246,0.1)' : 'rgba(52,211,153,0.1)' }}>
              {editingProject ? <Edit2 size={14} style={{ color: '#60a5fa' }} /> : <Plus size={14} style={{ color: '#34d399' }} />}
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{editingProject ? 'Edit Project' : 'New Project'}</span>
          </div>
          <form ref={formRef} onSubmit={handleSubmit} style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Project Title *</label>
                <input name="title" required placeholder="e.g. E-Commerce Platform" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Category *</label>
                <input name="category" required placeholder="e.g. Web Development" style={inputStyle} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={labelStyle}>Technologies (comma separated) *</label>
                  <input name="tech" required placeholder="e.g. React, Next.js, Tailwind CSS" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Description</label>
                  <textarea name="description" rows={3} placeholder="Briefly describe the project..." style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }} />
                </div>
              </div>
              
              {/* IMAGE UPLOAD */}
              <div>
                <label style={labelStyle}>Project Thumbnail</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    height: 120,
                    borderRadius: 8,
                    border: '1px dashed rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    position: 'relative'
                  }}
                >
                  {imagePreview ? (
                    <>
                      <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}>
                         <Upload size={20} style={{ color: '#fff' }} />
                      </div>
                    </>
                  ) : (
                    <>
                      <ImageIcon size={24} style={{ color: '#1e293b', marginBottom: 8 }} />
                      <span style={{ fontSize: 11, color: '#475569' }}>Click to upload image</span>
                    </>
                  )}
                </div>
                <input 
                  type="file" 
                  name="imageFile" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}><Globe size={11} style={{ display: 'inline', marginRight: 4 }} />Live URL</label>
                <input name="link" type="url" placeholder="https://..." style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}><Code size={11} style={{ display: 'inline', marginRight: 4 }} />GitHub URL</label>
                <input name="github" type="url" placeholder="https://github.com/..." style={inputStyle} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <button type="button" onClick={handleCancel} style={{ padding: '9px 18px', borderRadius: 8, fontSize: 12, fontWeight: 600, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" disabled={isSubmitting} style={{ padding: '9px 20px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: '#2563eb', border: 'none', color: '#fff', cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.7 : 1 }}>
                {isSubmitting ? 'Uploading...' : editingProject ? 'Update Project' : 'Save Project'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PROJECTS TABLE */}
      <div style={{ background: '#0d0d10', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>
                <th style={{ padding: '12px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em', whiteSpace: 'nowrap' }}>Project</th>
                <th style={{ padding: '12px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em', whiteSpace: 'nowrap' }}>Stack</th>
                <th style={{ padding: '12px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em', whiteSpace: 'nowrap' }}>Links</th>
                <th style={{ padding: '12px 18px', textAlign: 'right', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em', whiteSpace: 'nowrap' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {initialProjects.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '60px 20px', textAlign: 'center' }}>
                    <FolderKanban size={32} style={{ color: '#1e293b', display: 'block', margin: '0 auto 12px' }} />
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', margin: '0 0 4px' }}>No projects yet</p>
                    <p style={{ fontSize: 12, color: '#1f2937', margin: 0 }}>Click "Add Project" to create your first one.</p>
                  </td>
                </tr>
              ) : (
                initialProjects.map((project, i) => (
                  <tr key={project.id} style={{ borderBottom: i < initialProjects.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {project.imageUrl
                            ? <img src={project.imageUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            : <FolderKanban size={16} style={{ color: '#374151' }} />
                          }
                        </div>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', margin: '0 0 3px', whiteSpace: 'nowrap' }}>{project.title}</p>
                          <span style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', background: 'rgba(255,255,255,0.04)', padding: '2px 7px', borderRadius: 4 }}>
                            {project.category}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, maxWidth: 250 }}>
                        {project.tech.split(',').slice(0, 4).map((t, idx) => (
                          <span key={idx} style={{ fontSize: 10, fontWeight: 600, color: '#60a5fa', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.12)', padding: '2px 8px', borderRadius: 4 }}>
                            {t.trim()}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noopener noreferrer"
                            style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, color: '#60a5fa', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.12)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Globe size={11} /> Live
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer"
                            style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, color: '#94a3b8', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Code size={11} /> Code
                          </a>
                        )}
                        {!project.link && !project.github && <span style={{ fontSize: 11, color: '#334155' }}>—</span>}
                      </div>
                    </td>
                    <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                        <button onClick={() => handleEdit(project)}
                          style={{ padding: 7, borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          title="Edit">
                          <Edit2 size={14} />
                        </button>
                        <button onClick={() => handleDelete(project.id)}
                          style={{ padding: 7, borderRadius: 6, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.1)', color: '#f87171', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
