'use client';

import { ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  MessageSquare,
  User,
  Shield,
  Settings,
  FileText,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
} from 'lucide-react';
import { logout } from '@/app/actions/auth';

const NAV_LINKS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Projects', href: '/admin/projects', icon: FolderKanban },
  { label: 'Experience', href: '/admin/experience', icon: Briefcase },
  { label: 'Blog Articles', href: '/admin/blog', icon: FileText },
  { label: 'About Me', href: '/admin/about', icon: User },
  { label: 'Tech Skills', href: '/admin/skills', icon: Shield },
  { label: 'Messages', href: '/admin/messages', icon: MessageSquare },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ─── FULL-SCREEN GRID: sidebar | content ─── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '220px 1fr',
          height: '100vh',
          width: '100vw',
          overflow: 'hidden',
          background: '#0a0a0c',
          color: '#e2e8f0',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        {/* ══════════ SIDEBAR ══════════ */}
        <aside
          style={{
            background: '#0d0d10',
            borderRight: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          {/* Logo */}
          <div style={{ padding: '20px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <Link href="/admin" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontWeight: 900, fontSize: 11 }}>Y</span>
              </div>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>YudaDash</span>
            </Link>
          </div>

          {/* Nav */}
          <nav style={{ flex: 1, padding: '16px 12px' }}>
            <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4b5563', padding: '0 8px', marginBottom: 8 }}>
              Menu
            </p>
            {NAV_LINKS.map(({ label, href, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '9px 10px',
                    borderRadius: 8,
                    marginBottom: 2,
                    fontSize: 13,
                    fontWeight: 500,
                    textDecoration: 'none',
                    color: active ? '#60a5fa' : '#64748b',
                    background: active ? 'rgba(59,130,246,0.1)' : 'transparent',
                    border: active ? '1px solid rgba(59,130,246,0.15)' : '1px solid transparent',
                    transition: 'all 0.15s',
                  }}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Profile */}
          <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', marginBottom: 6 }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(59,130,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', fontSize: 10, fontWeight: 700, border: '1px solid rgba(59,130,246,0.2)', flexShrink: 0 }}>
                YH
              </div>
              <div style={{ overflow: 'hidden' }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>Yuda Hasibuan</p>
                <p style={{ fontSize: 10, color: '#475569', margin: 0 }}>Admin</p>
              </div>
            </div>
            <button 
              onClick={() => logout()}
              style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '8px 10px', borderRadius: 8, fontSize: 11, fontWeight: 500, color: '#64748b', background: 'transparent', border: 'none', cursor: 'pointer', transition: 'all 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f87171')}
              onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
            >
              <LogOut size={13} />
              Sign Out
            </button>
          </div>
        </aside>

        {/* ══════════ MAIN CONTENT ══════════ */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 10,
          }}
        >
          {/* Header */}
          <header
            style={{
              height: 60,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 28px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              background: '#0a0a0c',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, color: '#374151', fontWeight: 500 }}>Admin</span>
              <span style={{ color: '#1f2937', fontSize: 14 }}>/</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0', textTransform: 'capitalize' }}>
                {pathname.split('/').filter(Boolean).pop() || 'dashboard'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ position: 'relative' }}>
                <Search style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#4b5563', width: 14, height: 14 }} />
                <input
                  placeholder="Search..."
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: '7px 14px 7px 32px', fontSize: 12, color: '#cbd5e1', outline: 'none', width: 200 }}
                />
              </div>
              <button style={{ position: 'relative', background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b', padding: 6, borderRadius: 6 }}>
                <Bell size={16} />
                <span style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, background: '#2563eb', borderRadius: '50%', border: '2px solid #0a0a0c' }} />
              </button>
              <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.06)' }} />
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#94a3b8', cursor: 'pointer' }}>
                YH
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main
            style={{
              flex: 1,
              overflowY: 'auto',
              overflowX: 'hidden',
              padding: '32px 28px',
              background: '#0a0a0c',
            }}
          >
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
