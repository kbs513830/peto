import React from 'react';
import { motion } from 'framer-motion';
import { Bell, MapPin, Clock, CheckCircle2, ChevronRight, Plus } from 'lucide-react';

const HomePage = () => {
  const schedule = [
    { time: '08:00', task: '아침 급여', status: 'done' },
    { time: '10:00', task: '오전 산책', status: 'done' },
    { time: '13:00', task: '점심 약', status: 'pending', id: 'med-1' },
    { time: '18:00', task: '저녁 급여', status: 'upcoming' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fw-container"
    >
      <header style={{ padding: '2rem 1.5rem 1rem' }}>
        <p className="label-md text-primary">Family Pet Care</p>
        <h1 className="headline-md">펫투</h1>
      </header>

      <div className="scroll-area">
        {/* Profile Card */}
        <section className="card bg-surface-lowest" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '80px', height: '80px', backgroundColor: '#E3E2E0', borderRadius: '1.5rem', backgroundImage: 'url(https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=150)', backgroundSize: 'cover' }} />
          <div>
            <h2 className="title-md">보리 <span style={{ color: '#4285f4', fontSize: '1rem' }}>♂</span></h2>
            <p className="body-sm">3살 / 골든 리트리버 / 28kg</p>
          </div>
          <ChevronRight style={{ marginLeft: 'auto', color: 'var(--outline-variant)' }} />
        </section>

        {/* Today's Care */}
        <section style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 className="title-md">오늘의 케어</h3>
            <button style={{ background: 'none', border: 'none', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Plus size={18} /> 추가
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {schedule.map((item, index) => (
              <div 
                key={index} 
                className="card bg-surface-lowest" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  padding: '1.25rem',
                  opacity: item.status === 'done' ? 0.6 : 1
                }}
              >
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '1rem', 
                  backgroundColor: item.status === 'done' ? 'var(--primary-container)' : 'var(--surface-container-low)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Clock size={20} color={item.status === 'done' ? '#fff' : 'var(--primary)'} />
                </div>
                <div style={{ flex: 1 }}>
                  <p className="label-md" style={{ color: 'var(--primary)', marginBottom: '2px' }}>{item.time}</p>
                  <p className="body-lg" style={{ fontWeight: 600 }}>{item.task}</p>
                </div>
                {item.status === 'done' ? (
                  <CheckCircle2 size={24} color="var(--primary)" />
                ) : (
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--outline-variant)' }} />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Regular Checkup */}
        <section className="card" style={{ background: 'linear-gradient(135deg, #496551 0%, #6b8a75 100%)', color: '#fff', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <MapPin size={16} />
            <p className="label-md" style={{ color: 'rgba(255,255,255,0.8)' }}>병원 정기 검진</p>
          </div>
          <h3 className="title-md" style={{ color: '#fff', marginBottom: '1rem' }}>다올 동물의료센터</h3>
          <button className="btn btn-secondary" style={{ minHeight: '44px', width: '100%', fontSize: '0.875rem' }}>준비사항 체크하기</button>
        </section>

        {/* Family Activity */}
        <section>
          <h3 className="title-md" style={{ marginBottom: '1rem' }}>가족 활동</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--primary)', borderRadius: '50%', marginTop: '6px' }} />
              <div>
                <p className="body-sm" style={{ color: 'var(--primary)', fontWeight: 600 }}>방금 전</p>
                <p className="body-lg">동생이 저녁 산책을 완료했어요.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--outline-variant)', borderRadius: '50%', marginTop: '6px' }} />
              <div>
                <p className="body-sm">2시간 전</p>
                <p className="body-lg">엄마가 오전 약 복용을 체크했어요.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default HomePage;
