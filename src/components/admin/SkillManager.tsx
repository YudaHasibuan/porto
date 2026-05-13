'use client';

import { useState, useRef } from 'react';
import { Plus, Edit2, Trash2, X, Shield, Code, Settings, Database, Terminal } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { addSkill, updateSkill, deleteSkill } from '@/app/actions/skill';

type Skill = {
  id: string;
  name: string;
  category: string;
  order: number;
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

export default function SkillManager({ initialSkills }: { initialSkills: Skill[] }) {
  const router = useRouter();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const result = editingSkill 
      ? await updateSkill(editingSkill.id, formData)
      : await addSkill(formData);
    
    if (result.success) {
      setIsFormOpen(false);
      setEditingSkill(null);
      formRef.current?.reset();
      router.refresh();
    } else {
      alert(result.error || 'Failed to save skill');
    }
    setIsSubmitting(false);
  };

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill);
    setIsFormOpen(true);
    setTimeout(() => {
      if (formRef.current) {
        const f = formRef.current;
        (f.elements.namedItem('name') as HTMLInputElement).value = skill.name || '';
        (f.elements.namedItem('category') as HTMLSelectElement).value = skill.category || 'Frontend';
        (f.elements.namedItem('order') as HTMLInputElement).value = skill.order.toString();
      }
    }, 0);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this skill?')) {
      await deleteSkill(id);
      router.refresh();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc', margin: 0 }}>Tech Skills</h1>
          <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 0' }}>Showcase your technical expertise.</p>
        </div>
        <button
          onClick={() => isFormOpen ? setIsFormOpen(false) : setIsFormOpen(true)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 8, 
            fontSize: 12, fontWeight: 600, cursor: 'pointer', background: isFormOpen ? 'rgba(239,68,68,0.1)' : '#2563eb',
            color: isFormOpen ? '#f87171' : '#fff', border: 'none'
          }}
        >
          {isFormOpen ? <><X size={14} /> Cancel</> : <><Plus size={14} /> Add Skill</>}
        </button>
      </div>

      {isFormOpen && (
        <div style={{ background: '#0d0d10', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, overflow: 'hidden' }}>
          <form ref={formRef} onSubmit={handleSubmit} style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'flex-end' }}>
            <div style={{ flex: 2 }}>
              <label style={labelStyle}>Skill Name</label>
              <input name="name" required placeholder="e.g. TypeScript" style={inputStyle} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Category</label>
              <select name="category" style={inputStyle}>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="Tools">Tools/DevOps</option>
                <option value="AI/ML">AI/ML</option>
              </select>
            </div>
            <div style={{ width: 80 }}>
              <label style={labelStyle}>Order</label>
              <input name="order" type="number" defaultValue="0" style={inputStyle} />
            </div>
            <button type="submit" disabled={isSubmitting} style={{ padding: '10px 20px', borderRadius: 8, background: '#2563eb', color: '#fff', border: 'none', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
              {isSubmitting ? '...' : editingSkill ? 'Update' : 'Add'}
            </button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {['Frontend', 'Backend', 'Database', 'Tools', 'AI/ML'].map(cat => {
          const catSkills = initialSkills.filter(s => s.category === cat);
          if (catSkills.length === 0 && !isFormOpen) return null;
          
          return (
            <div key={cat} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 20 }}>
              <h3 style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                {cat === 'Frontend' && <Code size={14} />}
                {cat === 'Backend' && <Terminal size={14} />}
                {cat === 'Database' && <Database size={14} />}
                {cat === 'Tools' && <Settings size={14} />}
                {cat === 'AI/ML' && <Shield size={14} />}
                {cat}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {catSkills.map(skill => (
                  <div key={skill.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ fontSize: 13, color: '#e2e8f0', fontWeight: 500 }}>{skill.name}</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button onClick={() => handleEdit(skill)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', padding: 4 }}><Edit2 size={12} /></button>
                      <button onClick={() => handleDelete(skill.id)} style={{ background: 'none', border: 'none', color: '#991b1b', cursor: 'pointer', padding: 4 }}><Trash2 size={12} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
