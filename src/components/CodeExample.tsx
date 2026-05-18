import { useState } from "react";

interface CodeExampleProps {
  title: string;
  code: string;
  output: string;
  explanation?: string;
}

const CodeExample = ({ title, code, output, explanation }: CodeExampleProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      marginBottom: "24px",
      border: "1px solid rgba(148, 163, 184, 0.12)",
      borderRadius: "18px",
      overflow: "hidden",
      boxShadow: "0 10px 30px rgba(2, 6, 23, 0.04)",
      background: "#ffffff",
      transition: 'transform 200ms ease, box-shadow 200ms ease'
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #eef2ff 0%, #e0f2fe 100%)",
        borderBottom: "1px solid rgba(148, 163, 184, 0.06)",
        padding: "16px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#60a5fa"
          }} />
          <h4 style={{
            margin: "0",
            fontSize: "15px",
            fontWeight: "700",
            color: "#0f172a",
            letterSpacing: "-0.01em"
          }}>
            {title}
          </h4>
        </div>
        <button
          onClick={handleCopy}
          style={{
              background: copied ? "linear-gradient(135deg, #059669 0%, #047857 100%)" : "linear-gradient(135deg, #06b6d4 0%, #0ea5b7 100%)",
              color: "white",
              padding: "8px 16px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "700",
              transition: "transform 180ms ease, box-shadow 180ms ease",
              boxShadow: "0 8px 20px rgba(6, 182, 212, 0.14)",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
        >
          {copied ? (
            <>
              <span>✓</span>
              Kopyalandı
            </>
          ) : (
            <>
              <span>📋</span>
              Kopyala
            </>
          )}
        </button>
      </div>

      {/* Explanation */}
      {explanation && (
        <div style={{
          background: "rgba(254, 243, 199, 0.95)",
          borderBottom: "1px solid rgba(245, 158, 11, 0.12)",
          padding: "16px 20px",
          fontSize: "15px",
          color: "#92400e",
          lineHeight: "1.7"
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <span style={{ fontSize: "18px", marginTop: "2px" }}>💡</span>
            <div>
              <strong style={{ color: "#78350f" }}>Açıklama:</strong> {explanation}
            </div>
          </div>
        </div>
      )}

      {/* Code */}
      <div style={{ position: "relative" }}>
        <pre style={{
          background: "linear-gradient(135deg, #0b1224 0%, #0f172a 100%)",
          color: "#e6eef7",
          padding: "20px",
          margin: "0",
          overflow: "auto",
          fontSize: "13px",
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
          lineHeight: "1.7",
          borderRadius: 8
        }}>
          <code style={{
            background: "transparent",
            color: "inherit",
            fontFamily: "inherit",
            fontSize: "inherit",
            lineHeight: "inherit"
          }}>
            {code}
          </code>
        </pre>
        <div style={{
          position: "absolute",
          top: "14px",
          left: "14px",
          display: "flex",
          gap: "8px"
        }}>
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#f59e0b" }} />
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#10b981" }} />
        </div>
      </div>

      {/* Output */}
      <div style={{
        background: "linear-gradient(135deg, #f8fffb 0%, #f0fdf4 100%)",
        borderTop: "1px solid rgba(34, 197, 94, 0.12)",
        padding: "16px 20px",
        fontSize: "14px",
        color: "#166534",
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <span style={{ fontSize: "16px" }}>▶</span>
          <strong style={{ color: "#14532d", fontWeight: "700" }}>Çıktı:</strong>
        </div>
        <div style={{
          background: "#ffffff",
          border: "1px solid rgba(34, 197, 94, 0.3)",
          borderRadius: "10px",
          padding: "14px 18px",
          fontSize: "13px",
          color: "#166534",
          lineHeight: "1.75"
        }}>
          {output}
        </div>
      </div>
    </div>
  );
};

export default CodeExample;
