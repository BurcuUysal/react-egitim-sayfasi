import CodeExample from "./CodeExample";
import Quiz from "./Quiz";
import type { Lesson } from "../types/Lesson";

interface LessonDetailProps {
  lesson: Lesson;
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Başlangıç":
      return "linear-gradient(135deg, #22c55e 0%, #0f766e 100%)";
    case "Orta":
      return "linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)";
    case "İleri":
      return "linear-gradient(135deg, #ef4444 0%, #be123c 100%)";
    default:
      return "linear-gradient(135deg, #64748b 0%, #334155 100%)";
  }
};

const LessonDetail = ({ lesson }: LessonDetailProps) => {
  return (
    <div style={{ 
      width: "100%", 
      display: "flex", 
      flexDirection: "column", 
      gap: 32, 
      color: "#0f172a",
      // CRITICAL: Yükseklik ve overflow ayarlarını kaldırdık!
      // Artık bu kutu kendi içine hapsolmayacak, sayfa ile birlikte akacak.
    }}>
      
      {/* Header Section */}
      <section style={{ 
        padding: "48px 42px", 
        borderRadius: 36, 
        background: "#ffffff", 
        border: "1px solid rgba(148,163,184,0.16)", 
        boxShadow: "0 22px 55px rgba(15,23,42,0.06)",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }}>
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginBottom: 20 }}>
              <div style={{ padding: "10px 18px", borderRadius: 20, background: getDifficultyColor(lesson.difficulty), color: "white", fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}>{lesson.difficulty}</div>
              <div style={{ padding: "10px 18px", borderRadius: 20, background: "rgba(15,23,42,0.05)", color: "#475569", fontWeight: 600, fontSize: 13 }}>{lesson.category}</div>
              <div style={{ padding: "10px 18px", borderRadius: 20, background: "rgba(56,189,248,0.1)", color: "#0284c7", fontWeight: 700, fontSize: 13 }}>✨ Güncellenmiş Tasarım</div>
            </div>

            <h1 style={{ margin: "0 0 20px", fontSize: 58, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.04em" }}>{lesson.title}</h1>
            <div style={{ width: 80, height: 6, borderRadius: 999, background: getDifficultyColor(lesson.difficulty), marginBottom: 24 }} />
            <p style={{ color: "rgba(15,23,42,0.7)", fontSize: 19, lineHeight: 1.7, maxWidth: "90%" }}>{lesson.description}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ padding: 24, borderRadius: 24, background: "rgba(236, 246, 255, 0.6)", border: "1px solid rgba(96, 165, 250, 0.1)" }}>
              <p style={{ margin: 0, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.15em", color: "#2563eb", fontWeight: 700 }}>Öne Çıkan</p>
              <h3 style={{ margin: "12px 0 8px", fontSize: 18, color: "#1e3a8a" }}>Neden React?</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#475569" }}>Bileşen tabanlı yapı ve hızlı yeniden render ile UI'lar oluşturun.</p>
            </div>
            <div style={{ padding: 24, borderRadius: 24, background: "rgba(240, 253, 244, 0.6)", border: "1px solid rgba(34, 197, 94, 0.1)" }}>
              <p style={{ margin: 0, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.15em", color: "#16a34a", fontWeight: 700 }}>Ders Hedefi</p>
              <h3 style={{ margin: "12px 0 8px", fontSize: 18, color: "#14532d" }}>Temel Yetkinlik</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#475569" }}>Component ve State yapısını profesyonelce kavrayın.</p>
            </div>
          </div>
        </div>
      </section>

      {/* İçerik Kartları */}
      <div style={{ display: 'grid', gap: 40, paddingBottom: 60 }}>
        
        <article style={{ borderRadius: 32, background: '#ffffff', border: '1px solid rgba(148,163,184,0.12)', padding: 40, boxShadow: '0 10px 30px rgba(15,23,42,0.04)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg,#3b82f6 0%,#2dd4bf 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 20 }}>📖</div>
            <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Ders Özeti</h2>
          </div>
          <div style={{ display: 'grid', gap: 24 }}>
            {lesson.fullExplanation.split('\n\n').map((paragraph, i) => (
              <p key={i} style={{ margin: 0, color: '#475569', fontSize: 18, lineHeight: 1.8 }}>{paragraph}</p>
            ))}
          </div>
        </article>

        {lesson.examples && lesson.examples.length > 0 && (
          <section style={{ borderRadius: 32, background: '#ffffff', border: '1px solid rgba(148,163,184,0.12)', padding: 40, boxShadow: '0 10px 30px rgba(15,23,42,0.04)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg,#8b5cf6 0%,#d946ef 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 20 }}>💡</div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Kod Örnekleri</h2>
            </div>
            {lesson.examples.map((example, i) => (
              <CodeExample key={i} title={example.title} code={example.code} output={example.output} explanation={example.explanation} />
            ))}
          </section>
        )}

        {lesson.quiz && lesson.quiz.length > 0 && (
          <section style={{ 
            borderRadius: 32, 
            background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)', 
            border: '2px solid #e2e8f0', 
            padding: 40,
            boxShadow: '0 20px 40px rgba(0,0,0,0.03)' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 20 }}>🧠</div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Bilgi Testi</h2>
            </div>
            <Quiz questions={lesson.quiz} />
          </section>
        )}
      </div>
    </div>
  );
};

export default LessonDetail;