'use client';

import { Settings as SettingsIcon, User, Shield, Bell, Globe } from 'lucide-react';

const cardStyle = {
  background: 'rgba(255,255,255,0.025)',
  border: '1px solid rgba(255,255,255,0.07)',
  borderRadius: 12,
  padding: '24px',
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '20px',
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

export default function SettingsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, width: '100%' }}>
      
      {/* HEADER */}
      <div style={{ paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>Settings</h1>
        <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 0' }}>Manage your account and website preferences.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24 }}>
        
        {/* PROFILE */}
        <div style={cardStyle}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            <User size={16} style={{ color: '#2563eb' }} /> Profile Information
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={labelStyle}>Display Name</label>
              <input type="text" defaultValue="Yuda Hasibuan" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Email Address</label>
              <input type="email" defaultValue="admin@yudaverse.com" style={inputStyle} />
            </div>
            <button style={{ padding: '10px', borderRadius: 8, background: '#2563eb', border: 'none', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer', marginTop: 8 }}>
              Update Profile
            </button>
          </div>
        </div>

        {/* SECURITY */}
        <div style={cardStyle}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Shield size={16} style={{ color: '#f87171' }} /> Security
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', margin: '0 0 2px' }}>Change Password</p>
                <p style={{ fontSize: 11, color: '#475569', margin: 0 }}>Protect your account.</p>
              </div>
              <button style={{ padding: '6px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                Manage
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', margin: '0 0 2px' }}>Two-Factor Authentication</p>
                <p style={{ fontSize: 11, color: '#475569', margin: 0 }}>Extra layer of protection.</p>
              </div>
              <div style={{ width: 34, height: 18, background: '#1e293b', borderRadius: 10, position: 'relative', cursor: 'pointer' }}>
                <div style={{ position: 'absolute', left: 3, top: 3, width: 12, height: 12, background: '#475569', borderRadius: '50%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div style={cardStyle}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Globe size={16} style={{ color: '#34d399' }} /> SEO & Meta
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={labelStyle}>Site Title</label>
              <input type="text" defaultValue="YudaVerse | Portfolio" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Meta Description</label>
              <textarea rows={3} defaultValue="Professional portfolio showcasing web development and creative projects." style={{ ...inputStyle, resize: 'none', lineHeight: 1.5 }} />
            </div>
          </div>
        </div>

        {/* COMING SOON */}
        <div style={{ ...cardStyle, borderStyle: 'dashed', opacity: 0.4, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <Bell size={24} style={{ color: '#334155', marginBottom: 12 }} />
          <p style={{ fontSize: 13, fontWeight: 600, color: '#475569', margin: '0 0 4px' }}>Notifications</p>
          <p style={{ fontSize: 11, color: '#1e293b', margin: 0 }}>System alerts coming soon.</p>
        </div>

      </div>
    </div>
  );
}
