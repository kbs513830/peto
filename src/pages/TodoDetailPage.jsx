import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Clock, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TodoDetailPage = () => {
  const navigate = useNavigate();
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: 20 }}
      className="fw-container"
    >
      <header style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--on-surface)' }}>
          <ChevronLeft size={28} />
        </button>
        <h1 className="title-md">할 일 상세</h1>
      </header>

      <div className="scroll-area">
        <section className="card bg-surface-lowest shadow-sm" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '1.5rem', backgroundColor: 'rgba(152, 69, 59, 0.1)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Clock size={28} />
            </div>
            <div>
              <p className="label-md text-secondary">오후 1:00</p>
              <h2 className="headline-md" style={{ fontSize: '1.5rem' }}>점심 약 복용</h2>
            </div>
          </div>

          <div style={{ padding: '1.25rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', color: 'var(--primary)' }}>
              <Info size={18} />
              <p className="body-sm" style={{ fontWeight: 600, color: 'var(--primary)' }}>관리 주의사항</p>
            </div>
            <p className="body-sm">식사 후 30분 뒤에 급여해 주세요. 캡슐을 잘게 부수어 사료에 섞어주면 더 잘 먹습니다.</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <p className="label-md" style={{ marginBottom: '8px' }}>참고 메모</p>
            <textarea 
              className="input-field" 
              placeholder="특이사항이 있다면 적어주세요..." 
              style={{ minHeight: '120px', paddingTop: '1rem', borderRadius: '1.5rem', resize: 'none' }}
            />
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button className="btn btn-primary" style={{ width: '100%', gap: '8px' }}>
            <CheckCircle2 size={20} />
            완료로 표시하기
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--secondary)', marginTop: '8px' }}>
            <AlertCircle size={14} />
            <p className="label-md">가족들에게 완료 알림이 전송됩니다.</p>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default TodoDetailPage;
