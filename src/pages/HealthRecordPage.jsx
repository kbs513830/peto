import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Scale, Activity, Apple, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HealthRecordPage = () => {
  const navigate = useNavigate();
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 1.05 }}
      className="fw-container"
    >
      <header style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--on-surface)' }}>
          <ChevronLeft size={28} />
        </button>
        <h1 className="title-md">건강 기록</h1>
      </header>

      <div className="scroll-area">
        {/* Weight Section */}
        <section className="card bg-surface-lowest" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <Scale size={20} color="var(--primary)" />
            <h3 className="title-md" style={{ fontSize: '1.125rem' }}>체중 기록</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', marginBottom: '1rem' }}>
            <span style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>28.5</span>
            <span className="body-lg" style={{ marginBottom: '8px', fontWeight: 600 }}>kg</span>
            <span className="body-sm" style={{ marginBottom: '8px', marginLeft: 'auto', color: 'var(--primary)' }}>+0.5kg 변화</span>
          </div>
          <div style={{ height: '80px', backgroundColor: 'var(--surface-container-low)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p className="body-sm">체중 변화 그래프 (준비 중)</p>
          </div>
        </section>

        {/* Condition Check */}
        <section style={{ marginBottom: '2rem' }}>
          <h3 className="title-md" style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>오늘의 상태</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <p className="label-md" style={{ marginBottom: '12px' }}>배변 상태</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                {['정상', '설사', '변비'].map((tag, i) => (
                  <button key={tag} className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}`} style={{ minHeight: '48px', fontSize: '0.875rem' }}>{tag}</button>
                ))}
              </div>
            </div>

            <div>
              <p className="label-md" style={{ marginBottom: '12px' }}>식사량</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                {['전부 먹음', '일부 남김', '거부'].map((tag, i) => (
                  <button key={tag} className={`btn ${tag === '전부 먹음' ? 'btn-primary' : 'btn-secondary'}`} style={{ minHeight: '48px', fontSize: '0.875rem' }}>{tag}</button>
                ))}
              </div>
            </div>

            <div>
              <p className="label-md" style={{ marginBottom: '12px' }}>활동량</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                {['평소와 같음', '떨어짐', '활발함'].map((tag, i) => (
                  <button key={tag} className={`btn ${tag === '평소와 같음' ? 'btn-primary' : 'btn-secondary'}`} style={{ minHeight: '48px', fontSize: '0.875rem' }}>{tag}</button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Memo */}
        <section style={{ marginBottom: '2rem' }}>
          <h3 className="title-md" style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>메모</h3>
          <textarea className="input-field" placeholder="구토 유무나 특별한 모습이 있었나요?" style={{ minHeight: '100px', paddingTop: '1rem', resize: 'none' }} />
        </section>

        <button className="btn btn-primary" style={{ width: '100%' }}>기록 저장하기</button>
      </div>
    </motion.div>
  );
};

export default HealthRecordPage;
