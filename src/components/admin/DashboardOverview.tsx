'use client';

import { FolderKanban, MessageSquare, Briefcase, ArrowUpRight, ExternalLink, Plus, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

type StatType = 'projects' | 'experience' | 'messages';

const ICON_MAP = {
  projects: FolderKanban,
  experience: Briefcase,
  messages: MessageSquare,
};

const STAT_COLORS: Record<StatType, string> = {
  projects: '#60a5fa',
  experience: '#a78bfa',
  messages: '#34d399',
};

export default function DashboardOverview({
  stats,
  recentMessages,
  recentProjects,
}: {
  stats: { name: string; value: string; type: StatType; href: string; color: string }[];
  recentMessages: { id: string; name: string; message: string; createdAt: Date }[];
  recentProjects: { id: string; title: string; category: string; imageUrl?: string | null }[];
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, width: '100%' }}>

      {/* ── PAGE HEADER ── */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: 24, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>
            Dashboard
          </h1>
          <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 0', fontWeight: 400 }}>
            Welcome back, Yuda. Here's what's happening.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link
            href="/"
            target="_blank"
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: '#94a3b8', padding: '8px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)', textDecoration: 'none' }}
          >
            <ExternalLink size={13} /> Live Site
          </Link>
          <Link
            href="/admin/projects"
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: '#fff', padding: '8px 14px', borderRadius: 8, background: '#2563eb', textDecoration: 'none' }}
          >
            <Plus size={13} /> New Project
          </Link>
        </div>
      </div>

      {/* ── STAT CARDS ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {stats.map((stat) => {
          const Icon = ICON_MAP[stat.type];
          const color = STAT_COLORS[stat.type];
          return (
            <Link key={stat.type} href={stat.href} style={{ textDecoration: 'none' }}>
              <div style={{
                padding: '20px 22px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
                cursor: 'pointer',
                transition: 'border-color 0.2s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <div style={{ padding: 8, borderRadius: 8, background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={16} style={{ color }} />
                  </div>
                  <ArrowUpRight size={14} style={{ color: '#374151' }} />
                </div>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#475569', margin: '0 0 6px' }}>
                  {stat.name}
                </p>
                <p style={{ fontSize: 32, fontWeight: 700, color: '#f1f5f9', margin: 0, letterSpacing: '-0.03em', lineHeight: 1 }}>
                  {stat.value}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ── RECENT ACTIVITY ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

        {/* MESSAGES */}
        <div style={{ borderRadius: 12, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>
              <MessageSquare size={14} style={{ color: '#34d399' }} />
              Inbox
            </div>
            <Link href="/admin/messages" style={{ fontSize: 10, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.1em', textDecoration: 'none' }}>
              View All
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div style={{ padding: '40px 20px', textAlign: 'center' }}>
              <MessageSquare size={28} style={{ color: '#1f2937', marginBottom: 10, display: 'block', margin: '0 auto 10px' }} />
              <p style={{ fontSize: 12, color: '#374151', margin: 0, fontWeight: 500 }}>No messages yet</p>
              <p style={{ fontSize: 11, color: '#1f2937', margin: '4px 0 0' }}>Contact form messages will appear here.</p>
            </div>
          ) : (
            recentMessages.map((msg, i) => (
              <div key={msg.id} style={{
                display: 'flex',
                gap: 12,
                padding: '14px 20px',
                borderBottom: i < recentMessages.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                cursor: 'pointer',
              }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#64748b', flexShrink: 0, border: '1px solid rgba(255,255,255,0.06)' }}>
                  {msg.name.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{msg.name}</p>
                    <p style={{ fontSize: 10, color: '#374151', margin: 0, flexShrink: 0, marginLeft: 8 }}>
                      {new Date(msg.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                  <p style={{ fontSize: 11, color: '#475569', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontStyle: 'italic' }}>
                    {msg.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PROJECTS */}
        <div style={{ borderRadius: 12, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>
              <FolderKanban size={14} style={{ color: '#60a5fa' }} />
              Recent Projects
            </div>
            <Link href="/admin/projects" style={{ fontSize: 10, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.1em', textDecoration: 'none' }}>
              Manage
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <div style={{ padding: '40px 20px', textAlign: 'center' }}>
              <FolderKanban size={28} style={{ color: '#1f2937', display: 'block', margin: '0 auto 10px' }} />
              <p style={{ fontSize: 12, color: '#374151', margin: 0, fontWeight: 500 }}>No projects yet</p>
              <p style={{ fontSize: 11, color: '#1f2937', margin: '4px 0 0' }}>Add your first project to get started.</p>
            </div>
          ) : (
            recentProjects.map((proj, i) => (
              <div key={proj.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 20px',
                borderBottom: i < recentProjects.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                cursor: 'pointer',
              }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
                  {proj.imageUrl
                    ? <img src={proj.imageUrl} alt={proj.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <FolderKanban size={14} style={{ color: '#374151' }} />
                  }
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0', margin: '0 0 3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.title}</p>
                  <p style={{ fontSize: 10, color: '#475569', margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{proj.category}</p>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

      {/* ── STATUS BAR ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 20px',
        borderRadius: 10,
        background: 'rgba(255,255,255,0.015)',
        border: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 100, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.15)' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.1em' }}>All Systems Online</span>
          </div>
          <span style={{ fontSize: 12, color: '#374151' }}>Everything is running normally.</span>
        </div>
        <span style={{ fontSize: 10, color: '#1f2937', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Auto-sync enabled</span>
      </div>

    </div>
  );
}
