'use client';

import { useState, useRef } from 'react';
import { User, Save, Image as ImageIcon, Upload, FileText, FileDown, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { updateAbout } from '@/app/actions/about';

type AboutData = {
  id: string;
  title: string;
  bio: string;
  imageUrl?: string | null;
  resumeUrl?: string | null;
};

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  padding: '12px 16px',
  fontSize: 14,
  color: '#e2e8f0',
  outline: 'none',
  boxSizing: 'border-box' as const,
  fontFamily: 'inherit',
};

const labelStyle = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: '#475569',
  marginBottom: 8,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
};

export default function AboutManager({ initialData }: { initialData: AboutData }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(initialData.imageUrl || null);
  const [resumeName, setResumeName] = useState<string | null>(initialData.resumeUrl ? 'Current CV (PDF)' : null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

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

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeName(file.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      if (initialData.imageUrl) formData.append('existingImageUrl', initialData.imageUrl);
      if (initialData.resumeUrl) formData.append('existingResumeUrl', initialData.resumeUrl);

      const result = await updateAbout(formData);
      if (result.success) {
        alert('Information updated successfully!');
        router.refresh();
      } else {
        alert(result.error || 'Failed to update');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving data');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>
      
      <div style={{ paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>About Me & Resume</h1>
        <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 0' }}>Manage your profile bio, display image, and CV/Resume.</p>
      </div>

      <div style={{ background: '#0d0d10', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
        <form onSubmit={handleSubmit} style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 32 }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 40 }}>
            
            {/* LEFT SIDE: PHOTO & RESUME */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {/* Photo */}
              <div>
                <label style={labelStyle}>Profile Photo</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    width: '100%',
                    aspectRatio: '1/1',
                    borderRadius: 12,
                    border: '1px dashed rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.02)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', overflow: 'hidden', position: 'relative'
                  }}
                >
                  {imagePreview ? (
                    <img src={imagePreview} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ textAlign: 'center', padding: 20 }}>
                      <ImageIcon size={32} style={{ color: '#1e293b', marginBottom: 12 }} />
                      <p style={{ fontSize: 11, color: '#475569', margin: 0 }}>Upload Photo</p>
                    </div>
                  )}
                  <div style={{ position: 'absolute', bottom: 12, right: 12, background: '#2563eb', padding: 8, borderRadius: '50%', color: '#fff' }}>
                    <Upload size={12} />
                  </div>
                </div>
                <input type="file" name="imageFile" ref={fileInputRef} onChange={handleFileChange} accept="image/*" style={{ display: 'none' }} />
              </div>

              {/* Resume Upload */}
              <div>
                <label style={labelStyle}>CV / Resume (PDF)</label>
                <div 
                  onClick={() => resumeInputRef.current?.click()}
                  style={{
                    padding: '20px 16px',
                    borderRadius: 12,
                    border: resumeName ? '1px solid rgba(52,211,153,0.2)' : '1px dashed rgba(255,255,255,0.1)',
                    background: resumeName ? 'rgba(52,211,153,0.03)' : 'rgba(255,255,255,0.02)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ 
                    width: 40, height: 40, borderRadius: 10, 
                    background: resumeName ? 'rgba(52,211,153,0.1)' : 'rgba(255,255,255,0.04)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {resumeName ? <CheckCircle2 size={20} style={{ color: '#34d399' }} /> : <FileText size={20} style={{ color: '#475569' }} />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: resumeName ? '#e2e8f0' : '#475569', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {resumeName || 'Upload Resume'}
                    </p>
                    <p style={{ fontSize: 10, color: '#475569', margin: '2px 0 0' }}>PDF Format</p>
                  </div>
                  <Upload size={14} style={{ color: '#475569' }} />
                </div>
                <input type="file" name="resumeFile" ref={resumeInputRef} onChange={handleResumeChange} accept=".pdf" style={{ display: 'none' }} />
                
                {initialData.resumeUrl && (
                  <a href={initialData.resumeUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#2563eb', marginTop: 12, textDecoration: 'none', fontWeight: 600 }}>
                    <FileDown size={14} /> View Current CV
                  </a>
                )}
              </div>
            </div>

            {/* RIGHT SIDE: TEXT CONTENT */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <label style={labelStyle}>Professional Title</label>
                <input name="title" defaultValue={initialData.title} required placeholder="e.g. Fullstack Developer" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Biography / About Me</label>
                <textarea name="bio" defaultValue={initialData.bio} required rows={12} placeholder="Write a detailed introduction about yourself..." style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }} />
              </div>
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <button 
              type="submit" 
              disabled={isSubmitting}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '12px 28px', borderRadius: 8, fontSize: 14, fontWeight: 700,
                background: '#2563eb', border: 'none', color: '#fff', cursor: isSubmitting ? 'not-allowed' : 'pointer',
                opacity: isSubmitting ? 0.7 : 1, boxShadow: '0 4px 14px rgba(37,99,235,0.3)'
              }}
            >
              {isSubmitting ? 'Saving Changes...' : <><Save size={18} /> Save Settings</>}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
