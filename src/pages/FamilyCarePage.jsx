import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, ShieldCheck, Heart, Trash2, ChevronRight } from 'lucide-react';

const FamilyCarePage = () => {
  const members = [
    { name: '나', role: '산책 마스터', icon: ShieldCheck, color: '#496551', me: true },
    { name: '엄마', role: '영양사', icon: Heart, color: '#98453b' },
    { name: '동생', role: '위생 관리', icon: Users, color: '#88a68f' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      className="fw-container"
    >
      <header style={{ padding: '2rem 1.5rem 1rem' }}>
        <h1 className="headline-md">가족 공동 돌봄</h1>
        <p className="body-sm">보리를 함께 돌보는 가족들이에요.</p>
      </header>

      <div className="scroll-area">
        {/* Connection Status Section */}
        <section className="card bg-surface-low" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 className="title-md">연결된 가족</h3>
            <span className="label-md text-primary" style={{ backgroundColor: 'rgba(73, 101, 81, 0.1)', padding: '4px 12px', borderRadius: '12px' }}>3명</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {members.map((member, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '56px', 
                  height: '56px', 
                  borderRadius: '1.5rem', 
                  backgroundColor: member.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff'
                }}>
                  <member.icon size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <p className="body-lg" style={{ fontWeight: 600 }}>{member.name} {member.me && <span className="label-md" style={{ marginLeft: '4px', opacity: 0.6 }}>(나)</span>}</p>
                  <p className="body-sm">{member.role}</p>
                </div>
                <MoreHorizontal color="var(--outline-variant)" size={20} />
              </div>
            ))}
          </div>
        </section>

        {/* Invite Section */}
        <section style={{ marginBottom: '2rem' }}>
          <button className="btn btn-primary" style={{ width: '100%', gap: '8px' }}>
            <UserPlus size={20} />
            새로운 가족 초대하기
          </button>
        </section>

        {/* Roles Distribution */}
        <section>
          <h3 className="title-md" style={{ marginBottom: '1rem' }}>돌봄 역할 분담</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="card bg-surface-lowest" style={{ padding: '1.25rem' }}>
              <div style={{ color: 'var(--primary)', marginBottom: '8px' }}><Heart size={20} /></div>
              <p className="body-lg" style={{ fontWeight: 600 }}>식사/약</p>
              <p className="body-sm">엄마 담당</p>
            </div>
            <div className="card bg-surface-lowest" style={{ padding: '1.25rem' }}>
              <div style={{ color: 'var(--primary)', marginBottom: '8px' }}><Users size={20} /></div>
              <p className="body-lg" style={{ fontWeight: 600 }}>산책/놀이</p>
              <p className="body-sm">나 담당</p>
            </div>
            <div className="card bg-surface-lowest" style={{ padding: '1.25rem', gridColumn: 'span 2' }}>
              <p className="body-lg" style={{ fontWeight: 600 }}>위생/관리</p>
              <p className="body-sm">동생 담당 (목욕, 발톱 깎기 등)</p>
            </div>
          </div>
        </section>

        <div className="spacer-32" />
        
        {/* Activity Feed Snippet */}
        <div style={{ textAlign: 'center', opacity: 0.5 }}>
          <p className="body-sm">모든 활동 내역은 실시간으로 공유됩니다.</p>
        </div>
      </div>
    </motion.div>
  );
};

// Placeholder for MoreHorizontal if missing icons
const MoreHorizontal = ({ color, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
  </svg>
);

export default FamilyCarePage;
