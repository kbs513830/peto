import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Sparkles, CheckCircle2, ShieldCheck, Zap, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PremiumPage = () => {
  const navigate = useNavigate();

  const benefits = [
    { title: '무제한 가족 초대', desc: '온 가족이 함께 보리를 돌보세요.', icon: ShieldCheck },
    { title: '병원 리포트 무제한 생성', desc: '진료 시 유용한 건강 요약을 매주 받으세요.', icon: Heart },
    { title: '우리 애 건강 분석 AI', desc: '데이터를 분석해 건강 위험도를 체크합니다.', icon: Zap },
    { title: '광고 없이 쾌적하게', desc: '광고 없는 깔끔한 화면을 제공합니다.', icon: Sparkles },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      className="fw-container"
    >
      <header style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--on-surface)' }}>
          <ChevronLeft size={28} />
        </button>
        <h1 className="title-md">멤버십 혜택</h1>
      </header>

      <div className="scroll-area">
        <section className="card" style={{ 
          background: 'linear-gradient(135deg, #496551 0%, #88a68f 100%)', 
          color: '#fff', 
          marginBottom: '2rem',
          textAlign: 'center',
          padding: '2.5rem 1.5rem'
        }}>
          <div style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '8px' }}><Sparkles size={32} style={{ margin: '0 auto' }} /></div>
          <h2 className="headline-md" style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '8px' }}>Pettu Premium</h2>
          <p className="body-lg" style={{ opacity: 0.9 }}>더 세심한 관리를 위한 시작</p>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {benefits.map((benefit, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                <div style={{ 
                  width: '44px', 
                  height: '44px', 
                  borderRadius: '1rem', 
                  backgroundColor: 'var(--surface-container-low)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0
                }}>
                  <benefit.icon size={22} />
                </div>
                <div>
                  <h3 className="body-lg" style={{ fontWeight: 600, marginBottom: '2px' }}>{benefit.title}</h3>
                  <p className="body-sm">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card bg-surface-low" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <p className="label-md" style={{ marginBottom: '8px' }}>월 구독료</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>4,900</span>
            <span className="body-lg" style={{ fontWeight: 600 }}>원 / 월</span>
          </div>
        </section>

        <section>
          <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>7일간 무료로 체험하기</button>
          <p className="body-sm" style={{ textAlign: 'center', fontSize: '0.75rem' }}>체험 종료 24시간 전 알림을 보내드려요.</p>
        </section>
      </div>
    </motion.div>
  );
};

export default PremiumPage;
