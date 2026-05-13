'use client';

import { useState, useRef } from 'react';
import { Plus, Edit2, Trash2, X, Briefcase, Calendar, Building2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { addExperience, updateExperience, deleteExperience } from '@/app/actions/experience';

type Experience = {
  id: string;
  role: string;
  company: string;
  date: string;
  description: string;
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

export default function ExperienceManager({ initialExperiences }: { initialExperiences: Experience[] }) {
  const router = useRouter();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Starting experience submission...');
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const result = editingExperience
        ? await updateExperience(editingExperience.id, formData)
        : await addExperience(formData);
      
      console.log('Action result:', result);
      
      if (result.success) {
        setIsFormOpen(false);
        setEditingExperience(null);
        formRef.current?.reset();
        router.refresh();
      } else {
        alert(result.error || 'Something went wrong');
      }
    } catch (err) {
      console.error('Submission error:', err);
      alert('Failed to connect to server');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (exp: Experience) => {
    setEditingExperience(exp);
    setIsFormOpen(true);
    setTimeout(() => {
      if (formRef.current) {
        const f = formRef.current;
        (f.elements.namedItem('role') as HTMLInputElement).value = exp.role || '';
        (f.elements.namedItem('company') as HTMLInputElement).value = exp.company || '';
        (f.elements.namedItem('date') as HTMLInputElement).value = exp.date || '';
        (f.elements.namedItem('description') as HTMLTextAreaElement).value = exp.description || '';
      }
    }, 0);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingExperience(null);
    formRef.current?.reset();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this experience? This cannot be undone.')) {
      const result = await deleteExperience(id);
      if (!result.success) alert(result.error || 'Failed to delete');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>Experience</h1>
          <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 0' }}>Showcase your professional timeline.</p>
        </div>
        <button 
          onClick={() => {
            console.log('Add Experience clicked');
            isFormOpen ? handleCancel() : setIsFormOpen(true);
          }}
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
          {isFormOpen ? <><X size={14} style={{ pointerEvents: 'none' }} /> Cancel</> : <><Plus size={14} style={{ pointerEvents: 'none' }} /> New Experience</>}
        </button>
      </div>

      {/* FORM */}
      {isFormOpen && (
        <div style={{ 
          background: '#0d0d10', 
          border: '1px solid rgba(255,255,255,0.08)', 
          borderRadius: 12, 
          overflow: 'hidden',
          position: 'relative',
          zIndex: 50,
        }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ padding: '5px', borderRadius: 6, background: editingExperience ? 'rgba(59,130,246,0.1)' : 'rgba(52,211,153,0.1)' }}>
              {editingExperience ? <Edit2 size={14} style={{ color: '#60a5fa' }} /> : <Plus size={14} style={{ color: '#34d399' }} />}
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{editingExperience ? 'Edit Experience' : 'New Experience'}</span>
          </div>
          <form ref={formRef} onSubmit={handleSubmit} style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Job Role *</label>
                <input name="role" required placeholder="e.g. Senior Software Engineer" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Company *</label>
                <input name="company" required placeholder="e.g. Google Inc." style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Duration / Date *</label>
              <input name="date" required placeholder="e.g. Jan 2022 - Present" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Description *</label>
              <textarea 
                name="description" 
                rows={4} 
                required
                placeholder="Describe your responsibilities and impact..." 
                style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }} 
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <button 
                type="button" 
                onClick={handleCancel}
                style={{ padding: '9px 18px', borderRadius: 8, fontSize: 12, fontWeight: 600, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8', cursor: 'pointer' }}
              >
                Discard
              </button>
              <button 
                type="submit" 
                disabled={isSubmitting}
                style={{ padding: '9px 20px', borderRadius: 8, fontSize: 12, fontWeight: 700, background: '#2563eb', border: 'none', color: '#fff', cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.7 : 1 }}
              >
                {isSubmitting ? 'Saving...' : editingExperience ? 'Update' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* LIST TABLE */}
      <div style={{ background: '#0d0d10', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>
              <th style={{ padding: '12px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Position</th>
              <th style={{ padding: '12px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Duration</th>
              <th style={{ padding: '12px 18px', textAlign: 'right', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {initialExperiences.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ padding: '60px 20px', textAlign: 'center' }}>
                  <Briefcase size={32} style={{ color: '#1e293b', display: 'block', margin: '0 auto 12px' }} />
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', margin: '0 0 4px' }}>Timeline is empty</p>
                  <p style={{ fontSize: 12, color: '#1f2937', margin: 0 }}>Add your work history to show it on your portfolio.</p>
                </td>
              </tr>
            ) : (
              initialExperiences.map((exp, i) => (
                <tr key={exp.id} style={{ borderBottom: i < initialExperiences.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                  <td style={{ padding: '16px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Building2 size={18} style={{ color: '#3b82f6', opacity: 0.8 }} />
                      </div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', margin: '0 0 3px' }}>{exp.role}</p>
                        <p style={{ fontSize: 11, color: '#475569', margin: 0 }}>{exp.company}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                       <Calendar size={12} style={{ color: '#1e293b' }} />
                       <span style={{ fontSize: 11, fontWeight: 600, color: '#475569' }}>{exp.date}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 18px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button onClick={() => handleEdit(exp)} style={{ padding: 7, borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: '#64748b', cursor: 'pointer' }}><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(exp.id)} style={{ padding: 7, borderRadius: 6, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.1)', color: '#f87171', cursor: 'pointer' }}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
