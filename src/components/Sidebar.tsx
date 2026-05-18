import type { Lesson } from "../types/Lesson";

type Props = {
  lessons: Lesson[];
  selected: Lesson | null;
  onSelect: (lesson: Lesson, tab?: string) => void;
};

const Sidebar = ({ lessons, selected, onSelect }: Props) => {
  const categories = Array.from(new Set(lessons.map((l) => l.category)));

  return (
    <aside style={{
      width: "100%",
      background: "#ffffff",
      border: "1px solid rgba(148, 163, 184, 0.24)",
      borderRadius: "32px",
      padding: "28px",
      boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)",
      position: "relative"
    }}>
      <div style={{
        position: "absolute",
        top: "-20px",
        right: "-20px",
        width: "110px",
        height: "110px",
        background: "radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, transparent 65%)",
        borderRadius: "50%",
        pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute",
        bottom: "-20px",
        left: "-20px",
        width: "90px",
        height: "90px",
        background: "radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, transparent 65%)",
        borderRadius: "50%",
        pointerEvents: "none"
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "32px"
        }}>
          <div style={{
            width: "50px",
            height: "50px",
            borderRadius: "18px",
            background: "linear-gradient(135deg, #38bdf8 0%, #22d3ee 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 15px 40px rgba(56, 189, 248, 0.3)"
          }}>
            <span style={{ fontSize: "24px" }}>🧭</span>
          </div>

          <div>
            <h2 style={{
              margin: 0,
              fontSize: "24px",
              fontWeight: 900,
              color: "#0f172a"
            }}>
              Ders Kataloğu
            </h2>
            <p style={{
              margin: "6px 0 0 0",
              fontSize: "14px",
              color: "#475569"
            }}>
              Hızlıca ders seçin ve öğrenmeye başlayın.
            </p>
          </div>
        </div>

        {categories.map((category) => (
          <div key={category} style={{ marginBottom: "32px" }}>
            <h3 style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#7dd3fc",
              marginBottom: "18px"
            }}>
              {category}
            </h3>

            <div style={{ display: "grid", gap: "14px" }}>
              {lessons
                .filter((lesson) => lesson.category === category)
                .map((lesson) => {
                  const isActive = selected?.id === lesson.id;
                  return (
                    <div key={lesson.id} style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        onClick={() => onSelect(lesson)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        padding: "18px 18px",
                        borderRadius: "22px",
                        border: isActive ? "1px solid rgba(56, 189, 248, 0.5)" : "1px solid rgba(148, 163, 184, 0.16)",
                        background: isActive ? "linear-gradient(135deg, rgba(56, 189, 248, 0.18) 0%, rgba(16, 185, 129, 0.14) 100%)" : "#f8fafc",
                        color: "#0f172a",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.25s ease",
                        boxShadow: isActive ? "0 16px 40px rgba(56, 189, 248, 0.18)" : "0 10px 28px rgba(15, 23, 42, 0.08)"
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = "translateX(2px)";
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                    >
                      <div style={{
                        width: "46px",
                        height: "46px",
                        borderRadius: "16px",
                        background: isActive ? "rgba(56, 189, 248, 0.14)" : "rgba(59, 130, 246, 0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }}>
                        <span style={{ fontSize: "20px" }}>
                          {lesson.difficulty === "Başlangıç" ? "🌱" : lesson.difficulty === "Orta" ? "🚀" : "⭐"}
                        </span>
                      </div>

                      <div style={{ flex: 1 }}>
                        <p style={{
                          margin: "0 0 6px 0",
                          fontSize: "15px",
                          fontWeight: 700,
                          lineHeight: 1.4,
                          color: "#0f172a"
                        }}>
                          {lesson.title}
                        </p>
                        <p style={{
                          margin: 0,
                          fontSize: "13px",
                          color: "#64748b",
                          lineHeight: 1.5
                        }}>
                          {lesson.difficulty} seviyesinde
                        </p>
                      </div>

                      <span style={{
                        fontSize: "12px",
                        color: isActive ? "#0284c7" : "#64748b",
                        fontWeight: 700
                      }}>
                        {isActive ? "Seçili" : "Göster"}
                      </span>
                      </button>

                      <button
                        aria-label={`Eğitim - ${lesson.title}`}
                        onClick={() => onSelect(lesson, 'tutorial')}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 12,
                          background: 'transparent',
                          border: '1px solid rgba(148,163,184,0.12)'
                        }}
                      >
                        Öğretici
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
