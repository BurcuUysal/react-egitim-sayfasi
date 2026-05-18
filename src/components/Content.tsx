import { useEffect, useState } from "react";
import LessonDetail from "./LessonDetail";
import CodeExample from "./CodeExample";
import Quiz from "./Quiz";
import type { Lesson } from "../types/Lesson";

type Props = {
  lesson: Lesson | null;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
};

const Content = ({ lesson, activeTab = 'overview', onTabChange }: Props) => {
  if (!lesson) {
    return (
      <div style={{
        flex: "1 1 0",
        minWidth: "420px",
        background: "#ffffff",
        border: "1px solid rgba(148, 163, 184, 0.16)",
        borderRadius: "32px",
        boxShadow: "0 15px 40px rgba(15, 23, 42, 0.08)",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "24px",
        minHeight: "calc(100vh - 220px)"
      }}>
        <div style={{
          width: "100px",
          height: "100px",
          borderRadius: "28px",
          background: "linear-gradient(135deg, #38bdf8 0%, #22d3ee 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 25px 70px rgba(56, 189, 248, 0.3)"
        }}>
          <span style={{ fontSize: "44px" }}>✨</span>
        </div>

        <div style={{
          textAlign: "center",
          maxWidth: "580px"
        }}>
          <h2 style={{
            margin: "0 0 18px 0",
            fontSize: "40px",
            fontWeight: 900,
            color: "#f8fafc"
          }}>
            İçerik seçin, öğrenmeye başlayın.
          </h2>
          <p style={{
            margin: 0,
            fontSize: "17px",
            lineHeight: 1.85,
            color: "rgba(226, 232, 240, 0.82)"
          }}>
            Sol taraftan bir ders seçerek sayfanın yenilenmiş tasarımını ve yeni renk düzenini keşfedin.
          </p>
        </div>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "14px"
        }}>
          {[
            { icon: "📘", label: "Akıllı Ders" },
            { icon: "🎯", label: "Net Hedef" },
            { icon: "⚡", label: "Hızlı Erişim" }
          ].map((item) => (
            <div key={item.label} style={{
              padding: "16px 20px",
              borderRadius: "999px",
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              color: "#e2e8f0",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <span>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const [isMobile, setIsMobile] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 720);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenModal(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Özet' },
    { id: 'tutorial', label: 'Eğitim' },
    { id: 'examples', label: 'Kodlar' },
    { id: 'quiz', label: 'Test' }
  ];

  const renderTutorial = (text: string) => (
    <div>
      {text.split('\n\n').map((para, i) => (
        <p key={i} style={{ color: '#0f172a', lineHeight: 1.8, marginBottom: 14 }}>{para}</p>
      ))}
    </div>
  );

  return (
    <div style={{
      flex: "1 1 0",
      minWidth: "420px",
      background: "#ffffff",
      border: "1px solid rgba(148, 163, 184, 0.16)",
      borderRadius: "32px",
      boxShadow: "0 15px 40px rgba(15, 23, 42, 0.08)",
      padding: "34px",
      overflow: "hidden",
      maxHeight: "calc(100vh - 220px)",
      overflowY: "auto"
    }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 18 }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => onTabChange?.(t.id)} style={{ padding: '8px 12px', borderRadius: 10, background: activeTab === t.id ? '#0369a1' : 'transparent', color: activeTab === t.id ? '#fff' : '#0f172a', border: '1px solid rgba(148,163,184,0.12)', transition: 'all 180ms ease' }}>{t.label}</button>
        ))}
      </div>

      {/* Mobile floating tutorial button */}
      {isMobile && (
        <button aria-label="Mobil öğretici aç" onClick={() => setOpenModal(true)} style={{ position: 'fixed', right: 20, bottom: 28, zIndex: 60, padding: '12px 16px', borderRadius: 14, background: '#06b6d4', color: 'white', boxShadow: '0 10px 30px rgba(6,182,212,0.18)', border: 'none' }}>Öğretici</button>
      )}

      {activeTab === 'overview' && <LessonDetail lesson={lesson} />}
      {activeTab === 'tutorial' && lesson && (
        <div style={{ width: '100%', borderRadius: 18, padding: 32, background: '#fbfdff', border: '1px solid rgba(148,163,184,0.08)', transition: 'all 220ms ease', boxShadow: '0 12px 40px rgba(2,6,23,0.06)', minHeight: '60vh' }}>
          <h2 style={{ marginTop: 0, fontSize: 28 }}>Derinlemesine Anlatım</h2>
          {renderTutorial(lesson.fullExplanation)}
          <div style={{ marginTop: 18 }}>
            <h3>Örnekler</h3>
            {lesson.examples?.map((ex, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <strong>{ex.title}</strong>
                <CodeExample title={ex.title} code={ex.code} output={ex.output} explanation={ex.explanation} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile modal for tutorial */}
      {isMobile && openModal && lesson && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 70, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setOpenModal(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(2,6,23,0.5)' }} />
          <div style={{ width: '96%', maxHeight: '90vh', overflowY: 'auto', borderRadius: 18, padding: 22, background: '#ffffff', zIndex: 72 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ margin: 0 }}>Eğitim — {lesson.title}</h2>
              <button onClick={() => setOpenModal(false)} style={{ background: 'transparent', border: 'none', fontSize: 18 }}>✕</button>
            </div>
            {renderTutorial(lesson.fullExplanation)}
            <div style={{ marginTop: 12 }}>
              {lesson.examples?.map((ex, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <strong>{ex.title}</strong>
                  <CodeExample title={ex.title} code={ex.code} output={ex.output} explanation={ex.explanation} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'examples' && lesson && (
        <div>
          {lesson.examples?.map((ex, i) => (
            <div key={i} style={{ marginBottom: 18 }}>
              <CodeExample title={ex.title} code={ex.code} output={ex.output} explanation={ex.explanation} />
            </div>
          ))}
        </div>
      )}

      {activeTab === 'quiz' && lesson && (
        <div>
          <Quiz questions={lesson.quiz ?? []} />
        </div>
      )}
    </div>
  );
};

export default Content;
