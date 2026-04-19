import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Check, Camera, Box, Utensils, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HospitalPrepPage = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([
    { id: 1, text: '공복 상태 유지 (최소 6시간)', icon: AlertTriangle, checked: false },
    { id: 2, text: '최근 배변 사진 (설사 여부 확인용)', icon: Camera, checked: false },
    { id: 3, text: '평소 먹는 사료 샘플', icon: Utensils, checked: false },
    { id: 4, text: '이동장(캐리어) 준비', icon: Box, checked: false },
  ]);

  const toggleItem = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      className="fw-container"
    >
      <header style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--on-surface)' }}>
          <ChevronLeft size={28} />
        </button>
        <h1 className="title-md">병원 방문 준비</h1>
      </header>

      <div className="scroll-area">
        <section className="card bg-surface-low" style={{ marginBottom: '1.5rem' }}>
          <h2 className="title-md" style={{ marginBottom: '4px' }}>보리의 정기 검진</h2>
          <p className="body-sm">다올 동물의료센터 / 오후 3:00</p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <p className="label-md" style={{ marginBottom: '1rem', color: 'var(--primary)' }}>체크리스트 ({items.filter(i => i.checked).length}/{items.length})</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {items.map((item) => (
              <div 
                key={item.id} 
                onClick={() => toggleItem(item.id)}
                className="card bg-surface-lowest" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  padding: '1.25rem',
                  cursor: 'pointer',
                  border: item.checked ? '1px solid var(--primary)' : '1px solid transparent',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '12px', 
                  backgroundColor: item.checked ? 'var(--primary)' : 'var(--surface-container-low)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: item.checked ? '#fff' : 'var(--on-surface-variant)'
                }}>
                  <item.icon size={20} />
                </div>
                <p className="body-lg" style={{ flex: 1, fontWeight: 500, color: item.checked ? 'var(--on-surface-variant)' : 'var(--on-surface)', textDecoration: item.checked ? 'line-through' : 'none' }}>
                  {item.text}
                </p>
                <div style={{ 
                  width: '24px', 
                  height: '24px', 
                  borderRadius: '50%', 
                  backgroundColor: item.checked ? 'var(--primary)' : 'transparent',
                  border: item.checked ? 'none' : '2px solid var(--outline-variant)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.checked && <Check size={16} color="#fff" />}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <button className="btn btn-primary" style={{ width: '100%' }}>준비 완료</button>
        </section>
      </div>
    </motion.div>
  );
};

export default HospitalPrepPage;
