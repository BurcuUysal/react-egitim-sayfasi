import { useState } from "react";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizProps {
  questions: QuizQuestion[];
}

const Quiz = ({ questions }: QuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleConfirm = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === questions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div style={{
        padding: "28px",
        background: "#fbfdff",
        borderRadius: "20px",
        border: "1px solid rgba(148, 163, 184, 0.16)",
        boxShadow: "0 20px 60px rgba(15, 23, 42, 0.08)",
        backdropFilter: "blur(16px)",
        textAlign: "center"
      }}>
        <div style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: percentage >= 70 ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" : "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 24px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)"
        }}>
          <span style={{ fontSize: "32px" }}>{percentage >= 70 ? "🎉" : "📚"}</span>
        </div>
        <h2 style={{
          fontSize: "32px",
          fontWeight: "800",
          color: "#0f172a",
          marginBottom: "16px"
        }}>
          Quiz Tamamlandı!
        </h2>
        <p style={{
          fontSize: "18px",
          color: "#475569",
          marginBottom: "24px"
        }}>
          Skorunuz: {score}/{questions.length} ({percentage}%)
        </p>
        <p style={{
          fontSize: "16px",
          color: "#64748b",
          marginBottom: "32px"
        }}>
          {percentage >= 90 ? "Mükemmel! Konuyu çok iyi öğrendiniz." :
           percentage >= 70 ? "İyi iş! Temel kavramları anladınız." :
           "Daha fazla pratik yapmanız gerekebilir."}
        </p>
        <button
          onClick={handleRestart}
          style={{
            background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
            color: "white",
            padding: "14px 32px",
            borderRadius: "12px",
            border: "none",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)"
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 12px 32px rgba(59, 130, 246, 0.4)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 24px rgba(59, 130, 246, 0.3)";
          }}
        >
          Tekrar Dene
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div style={{
      padding: "24px",
      background: "#fbfdff",
      borderRadius: "20px",
      border: "1px solid rgba(148, 163, 184, 0.16)",
      boxShadow: "0 20px 60px rgba(15, 23, 42, 0.08)",
      backdropFilter: "blur(16px)"
    }}>
      {/* Progress Bar */}
      <div style={{
        marginBottom: "24px",
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }}>
        <div style={{
          flex: "1",
          height: "8px",
          background: "rgba(148, 163, 184, 0.2)",
          borderRadius: "4px",
          overflow: "hidden"
        }}>
          <div style={{
            height: "100%",
            width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
            borderRadius: "4px",
            transition: "width 0.3s ease"
          }} />
        </div>
        <span style={{
          fontSize: "14px",
          fontWeight: "600",
          color: "#64748b"
        }}>
          {currentQuestion + 1}/{questions.length}
        </span>
      </div>

      {/* Question */}
      <h3 style={{
        fontSize: "24px",
        fontWeight: "700",
        color: "#0f172a",
        marginBottom: "24px",
        lineHeight: "1.4"
      }}>
        {question.question}
      </h3>

      {/* Options */}
      <div style={{ marginBottom: "32px" }}>
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(index)}
            style={{
              display: "block",
              width: "100%",
              padding: "16px 20px",
              marginBottom: "12px",
              background: selectedAnswer === index
                ? (showResult
                    ? (index === question.correctAnswer
                        ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                        : "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)")
                    : "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)")
                : "rgba(241, 245, 249, 0.8)",
              color: selectedAnswer === index ? "white" : "#334155",
              border: selectedAnswer === index
                ? "none"
                : "1px solid rgba(148, 163, 184, 0.2)",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "500",
              textAlign: "left",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: selectedAnswer === index
                ? "0 8px 24px rgba(59, 130, 246, 0.3)"
                : "0 2px 8px rgba(15, 23, 42, 0.04)"
            }}
            onMouseOver={(e) => {
              if (selectedAnswer !== index && !showResult) {
                e.currentTarget.style.background = "rgba(59, 130, 246, 0.1)";
                e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.3)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseOut={(e) => {
              if (selectedAnswer !== index && !showResult) {
                e.currentTarget.style.background = "rgba(241, 245, 249, 0.8)";
                e.currentTarget.style.borderColor = "rgba(148, 163, 184, 0.2)";
                e.currentTarget.style.transform = "translateY(0)";
              }
            }}
          >
            <span style={{
              display: "inline-block",
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              background: selectedAnswer === index ? "rgba(255, 255, 255, 0.2)" : "rgba(148, 163, 184, 0.3)",
              textAlign: "center",
              lineHeight: "24px",
              fontSize: "12px",
              fontWeight: "700",
              marginRight: "12px",
              flexShrink: "0"
            }}>
              {String.fromCharCode(65 + index)}
            </span>
            {option}
          </button>
        ))}
      </div>

      {/* Result */}
      {showResult && (
        <div style={{
          padding: "20px",
          background: selectedAnswer === question.correctAnswer
            ? "rgba(16, 185, 129, 0.1)"
            : "rgba(239, 68, 68, 0.1)",
          border: `1px solid ${selectedAnswer === question.correctAnswer ? '#10b981' : '#ef4444'}`,
          borderRadius: "12px",
          marginBottom: "24px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "12px"
          }}>
            <span style={{
              fontSize: "20px"
            }}>
              {selectedAnswer === question.correctAnswer ? "✅" : "❌"}
            </span>
            <span style={{
              fontSize: "16px",
              fontWeight: "600",
              color: selectedAnswer === question.correctAnswer ? "#059669" : "#dc2626"
            }}>
              {selectedAnswer === question.correctAnswer ? "Doğru!" : "Yanlış!"}
            </span>
          </div>
          <p style={{
            fontSize: "15px",
            color: "#475569",
            lineHeight: "1.5",
            margin: "0"
          }}>
            {question.explanation}
          </p>
        </div>
      )}

      {/* Buttons */}
      <div style={{
        display: "flex",
        gap: "12px",
        justifyContent: "space-between"
      }}>
        <div style={{
          fontSize: "14px",
          color: "#64748b",
          fontWeight: "500"
        }}>
          Skor: {score}/{currentQuestion + (showResult ? 1 : 0)}
        </div>

        {!showResult ? (
          <button
            onClick={handleConfirm}
            disabled={selectedAnswer === null}
            style={{
              background: selectedAnswer !== null
                ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                : "rgba(148, 163, 184, 0.3)",
              color: "white",
              padding: "12px 24px",
              borderRadius: "10px",
              border: "none",
              fontSize: "15px",
              fontWeight: "600",
              cursor: selectedAnswer !== null ? "pointer" : "not-allowed",
              transition: "all 0.3s ease",
              boxShadow: selectedAnswer !== null
                ? "0 6px 20px rgba(16, 185, 129, 0.3)"
                : "none"
            }}
            onMouseOver={(e) => {
              if (selectedAnswer !== null) {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(16, 185, 129, 0.4)";
              }
            }}
            onMouseOut={(e) => {
              if (selectedAnswer !== null) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(16, 185, 129, 0.3)";
              }
            }}
          >
            Onayla
          </button>
        ) : (
          <button
            onClick={handleNext}
            style={{
              background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
              color: "white",
              padding: "12px 24px",
              borderRadius: "10px",
              border: "none",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 6px 20px rgba(59, 130, 246, 0.3)"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(59, 130, 246, 0.4)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.3)";
            }}
          >
            {currentQuestion < questions.length - 1 ? "Sonraki" : "Bitir"}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;