import { useState } from "react";
import type { Lesson } from "../types/Lesson";

type Props = {
  lesson: Lesson;
};

const LessonCard = ({ lesson }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      margin: '18px 0',
      padding: 18,
      maxWidth: 680,
      borderRadius: 16,
      background: 'linear-gradient(180deg, rgba(15,23,42,0.03), rgba(255,255,255,0.02))',
      border: '1px solid rgba(148,163,184,0.08)',
      boxShadow: '0 8px 30px rgba(2,6,23,0.06)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 18 }}>{lesson.title}</h3>
          <p style={{ margin: '6px 0 0 0', color: '#64748b' }}>{lesson.description}</p>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{
            padding: '8px 12px',
            borderRadius: 12,
            background: lesson.difficulty === 'Başlangıç' ? 'linear-gradient(90deg,#bbf7d0,#86efac)' : lesson.difficulty === 'Orta' ? 'linear-gradient(90deg,#fde68a,#fb923c)' : 'linear-gradient(90deg,#fecaca,#f87171)',
            fontWeight: 800,
            fontSize: 12
          }}>{lesson.difficulty}</div>

          <button onClick={() => setOpen(!open)} style={{ padding: '8px 12px' }}>{open ? 'Kapat' : 'Önizle'}</button>
        </div>
      </div>

      {open && (
        <pre style={{
          background: '#0f172a',
          color: '#e6eef7',
          padding: 14,
          borderRadius: 10,
          overflowX: 'auto',
          fontSize: 13
        }}>
          <code>{lesson.code}</code>
        </pre>
      )}
    </div>
  );
};

export default LessonCard;