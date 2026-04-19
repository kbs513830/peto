import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Camera, Calendar, Hash, Dog } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PetRegistrationPage = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: 20 }}
      className="fw-container"
    >
      <header style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--on-surface)' }}>
          <ChevronLeft size={28} />
        </button>
        <h1 className="title-md">반려동물 등록</h1>
      </header>

      <div className="scroll-area">
        <section style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ 
            width: '120px', 
            height: '120px', 
            borderRadius: '3rem', 
            backgroundColor: 'var(--surface-container-low)', 
            margin: '0 auto 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            border: '2px dashed var(--outline-variant)'
          }}>
            <Camera size={32} color="var(--outline-variant)" />
            <div style={{ 
              position: 'absolute', 
              bottom: '-4px', 
              right: '-4px', 
              width: '40px', 
              height: '40px', 
              borderRadius: '1rem', 
              backgroundColor: 'var(--primary)', 
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(73, 101, 81, 0.3)'
            }}>
              <Plus size={20} />
            </div>
          </div>
          <p className="body-sm">프로필 사진을 등록해 주세요</p>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
          <div>
            <p className="label-md" style={{ marginBottom: '8px' }}>이름</p>
            <input className="input-field" placeholder="반려동물의 이름을 입력하세요" />
          </div>

          <div>
            <p className="label-md" style={{ marginBottom: '12px' }}>성별</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-primary" style={{ flex: 1, minHeight: '48px' }}>남아</button>
              <button className="btn btn-secondary" style={{ flex: 1, minHeight: '48px' }}>여아</button>
            </div>
          </div>

          <div>
            <p className="label-md" style={{ marginBottom: '8px' }}>품종</p>
            <div style={{ position: 'relative' }}>
              <input className="input-field" placeholder="예: 골든 리트리버" />
              <Dog size={18} style={{ position: 'absolute', right: '1.5rem', top: '1.25rem', color: 'var(--outline-variant)' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <p className="label-md" style={{ marginBottom: '8px' }}>생일</p>
              <div style={{ position: 'relative' }}>
                <input className="input-field" placeholder="2023.01.01" />
                <Calendar size={18} style={{ position: 'absolute', right: '1.25rem', top: '1.25rem', color: 'var(--outline-variant)' }} />
              </div>
            </div>
            <div>
              <p className="label-md" style={{ marginBottom: '8px' }}>몸무게 (kg)</p>
              <div style={{ position: 'relative' }}>
                <input className="input-field" placeholder="0.0" />
                <Hash size={18} style={{ position: 'absolute', right: '1.25rem', top: '1.25rem', color: 'var(--outline-variant)' }} />
              </div>
            </div>
          </div>
        </section>

        <section>
          <button className="btn btn-primary" style={{ width: '100%' }}>등록 완료</button>
        </section>
      </div>
    </motion.div>
  );
};

// Internal Plus icon fallback
const Plus = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default PetRegistrationPage;
