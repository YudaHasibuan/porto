'use client';

import { useState } from 'react';
import { Trash2, CheckCircle, Mail, User, Clock, MessageSquare, X } from 'lucide-react';
import { markAsRead, deleteMessage } from '@/app/actions/message';

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
};

export default function MessageManager({ initialMessages }: { initialMessages: Message[] }) {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const handleMarkAsRead = async (id: string) => {
    const result = await markAsRead(id);
    if (!result.success) {
      alert(result.error || 'Failed to update message');
    } else {
        if (selectedMessage?.id === id) {
            setSelectedMessage({ ...selectedMessage, isRead: true });
        }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this message forever?')) {
      const result = await deleteMessage(id);
      if (!result.success) {
        alert(result.error || 'Failed to delete');
      }
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24, height: 'calc(100vh - 120px)', width: '100%' }}>
      
      {/* INBOX LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', background: '#0d0d10', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Mail size={14} style={{ color: '#2563eb' }} /> Inbox
          </h2>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {initialMessages.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 10px' }}>
              <p style={{ fontSize: 12, color: '#374151', margin: 0 }}>No messages found.</p>
            </div>
          ) : (
            initialMessages.map((msg) => (
              <div 
                key={msg.id}
                onClick={() => setSelectedMessage(msg)}
                style={{
                  padding: '14px 16px',
                  borderRadius: 10,
                  cursor: 'pointer',
                  background: selectedMessage?.id === msg.id ? 'rgba(59,130,246,0.1)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${selectedMessage?.id === msg.id ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)'}`,
                  opacity: msg.isRead ? 0.6 : 1,
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{msg.name}</p>
                  <span style={{ fontSize: 9, color: '#475569', fontWeight: 600 }}>{new Date(msg.createdAt).toLocaleDateString()}</span>
                </div>
                <p style={{ fontSize: 11, color: '#64748b', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{msg.message}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* MESSAGE VIEW */}
      <div style={{ background: '#0d0d10', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {selectedMessage ? (
          <>
            <div style={{ padding: '24px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', fontWeight: 700 }}>
                  {selectedMessage.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f8fafc', margin: '0 0 4px' }}>{selectedMessage.name}</h3>
                  <p style={{ fontSize: 12, color: '#64748b', margin: 0 }}>{selectedMessage.email}</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {!selectedMessage.isRead && (
                  <button onClick={() => handleMarkAsRead(selectedMessage.id)} style={{ padding: '8px 16px', borderRadius: 8, background: '#2563eb', border: 'none', color: '#fff', fontSize: 11, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle size={14} /> Mark Read
                  </button>
                )}
                <button onClick={() => handleDelete(selectedMessage.id)} style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', cursor: 'pointer' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2563eb' }} />
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Message Content</span>
                </div>
                <div style={{ fontSize: 14, color: '#cbd5e1', lineHeight: 1.8, whiteSpace: 'pre-wrap', background: 'rgba(255,255,255,0.01)', padding: '24px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.04)' }}>
                    {selectedMessage.message}
                </div>
            </div>
            
            <div style={{ padding: '16px 32px', borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#374151' }}>
                    <Clock size={12} />
                    <span style={{ fontSize: 10, fontWeight: 600 }}>Received on {new Date(selectedMessage.createdAt).toLocaleString()}</span>
                </div>
                <a href={`mailto:${selectedMessage.email}`} style={{ fontSize: 11, fontWeight: 700, color: '#2563eb', textDecoration: 'none', background: 'rgba(37,99,235,0.05)', padding: '6px 12px', borderRadius: 6, border: '1px solid rgba(37,99,235,0.1)' }}>
                    Reply via Email
                </a>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#1e293b' }}>
            <MessageSquare size={48} style={{ opacity: 0.1, marginBottom: 16 }} />
            <p style={{ fontSize: 14, fontWeight: 500 }}>Select a message to view details</p>
          </div>
        )}
      </div>

    </div>
  );
}
