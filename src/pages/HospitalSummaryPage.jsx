import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Share2, ClipboardList, TrendingUp, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HospitalSummaryPage = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0 }}
      className="fw-container"
    >
      <header style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--on-surface)' }}>
          <ChevronLeft size={28} />
        </button>
        <h1 className="title-md">진료용 요약 리포트</h1>
      </header>

      <div className="scroll-area">
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--primary)', 
            color: '#fff', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '0 auto 12px' 
          }}>
            <ClipboardList size={32} />
          </div>
          <h2 className="title-md">최근 7일 건강 요약</h2>
          <p className="body-sm">2026.04.13 ~ 2026.04.19</p>
        </div>

        <section className="card bg-surface-lowest" style={{ marginBottom: '1.5rem' }}>
          <h3 className="label-md" style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>종합 통계</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <TrendingUp size={20} color="var(--primary)" />
                <p className="body-lg">식사 완식률</p>
              </div>
              <p className="title-md" style={{ color: 'var(--primary)' }}>86% <span className="body-sm" style={{ fontWeight: 400 }}>(12/14)</span></p>
            </div>

            <div style={{ borderTop: '1px solid var(--surface-container-low)' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Calendar size={20} color="var(--primary)" />
                <p className="body-lg">총 산책 시간</p>
              </div>
              <p className="title-md" style={{ color: 'var(--primary)' }}>5.2h</p>
            </div>

            <div style={{ borderTop: '1px solid var(--surface-container-low)' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'top' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Activity size={20} color="var(--secondary)" />
                <p className="body-lg">배변 특이사항</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p className="body-lg" style={{ fontWeight: 600 }}>무른 변 1회</p>
                <p className="body-sm">어제 오후 4:20</p>
              </div>
            </div>
          </div>
        </section>

        <section className="card bg-surface-low" style={{ marginBottom: '2rem' }}>
          <h3 className="title-md" style={{ fontSize: '1rem', marginBottom: '8px' }}>선생님께 전달할 메시지</h3>
          <p className="body-sm">최근 사료를 바꾼 뒤로 변이 조금 묽어진 것 같아 확인 부탁드립니다.</p>
        </section>

        <section>
          <button className="btn btn-primary" style={{ width: '100%', gap: '8px' }}>
            <Share2 size={20} />
            선생님께 리포트 공유하기
          </button>
        </section>
      </div>
    </motion.div>
  );
};

export default HospitalSummaryPage;
