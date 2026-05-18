import { useState } from 'react';

const Footer = () => {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [clickedButton, setClickedButton] = useState<string | null>(null);

  const handleButtonClick = (buttonId: string) => {
    setClickedButton(buttonId);
    setTimeout(() => setClickedButton(null), 200);

    // Analytics ve tracking için
    console.log(`Button clicked: ${buttonId}`);

    // Burada analytics, tracking veya diğer işlemler yapılabilir
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #475569 75%, #64748b 100%)",
      color: "white",
      padding: "100px 20px 80px",
      marginTop: "60px",
      borderTop: "1px solid rgba(148, 163, 184, 0.2)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Enhanced Animated Background Elements */}
      <div style={{
        position: "absolute",
        top: "-80px",
        right: "-50px",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%)",
        borderRadius: "50%",
        animation: "float 8s ease-in-out infinite",
        filter: "blur(1px)"
      }} />
      <div style={{
        position: "absolute",
        bottom: "-60px",
        left: "-40px",
        width: "350px",
        height: "350px",
        background: "radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 65%)",
        borderRadius: "50%",
        animation: "float 10s ease-in-out infinite reverse",
        filter: "blur(1px)"
      }} />
      <div style={{
        position: "absolute",
        top: "40%",
        left: "60%",
        width: "200px",
        height: "200px",
        background: "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 60%)",
        borderRadius: "50%",
        animation: "float 12s ease-in-out infinite",
        filter: "blur(1px)"
      }} />
      <div style={{
        position: "absolute",
        top: "20%",
        right: "20%",
        width: "150px",
        height: "150px",
        background: "radial-gradient(circle, rgba(251, 191, 36, 0.08) 0%, transparent 60%)",
        borderRadius: "50%",
        animation: "float 14s ease-in-out infinite reverse",
        filter: "blur(1px)"
      }} />

      {/* Floating Particles */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "10%",
        width: "4px",
        height: "4px",
        background: "rgba(255, 255, 255, 0.6)",
        borderRadius: "50%",
        animation: "particleFloat 6s ease-in-out infinite"
      }} />
      <div style={{
        position: "absolute",
        top: "60%",
        right: "15%",
        width: "3px",
        height: "3px",
        background: "rgba(102, 126, 234, 0.8)",
        borderRadius: "50%",
        animation: "particleFloat 8s ease-in-out infinite reverse"
      }} />
      <div style={{
        position: "absolute",
        bottom: "20%",
        left: "70%",
        width: "5px",
        height: "5px",
        background: "rgba(16, 185, 129, 0.7)",
        borderRadius: "50%",
        animation: "particleFloat 10s ease-in-out infinite"
      }} />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          50% { transform: translateY(-25px) rotate(5deg) scale(1.05); }
        }
        @keyframes particleFloat {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.8; }
          50% { transform: translateY(-10px) translateX(-5px); opacity: 1; }
          75% { transform: translateY(-30px) translateX(15px); opacity: 0.6; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.3); }
          50% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.6); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>

      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        position: "relative",
        zIndex: "1"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "80px",
          marginBottom: "80px"
        }}>
          {/* Main Brand Section */}
          <div style={{ paddingRight: "30px" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginBottom: "32px"
            }}>
              <div style={{
                width: "70px",
                height: "70px",
                borderRadius: "20px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 15px 40px rgba(102, 126, 234, 0.4)",
                animation: "glow 4s ease-in-out infinite",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.1) rotate(5deg)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(102, 126, 234, 0.6)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1) rotate(0deg)";
                e.currentTarget.style.boxShadow = "0 15px 40px rgba(102, 126, 234, 0.4)";
              }}
              onClick={() => handleButtonClick('logo')}>
                <span style={{
                  fontSize: "32px",
                  animation: clickedButton === 'logo' ? 'bounce 0.3s ease' : 'none'
                }}>🚀</span>
              </div>
              <div>
                <h3 style={{
                  fontSize: "28px",
                  fontWeight: "900",
                  margin: "0 0 6px 0",
                  background: "linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "-0.02em"
                }}>
                  React Eğitim Platformu
                </h3>
                <p style={{
                  fontSize: "16px",
                  margin: "0",
                  opacity: "0.85",
                  color: "#cbd5e1",
                  fontWeight: "500"
                }}>
                  Modern web geliştirme öğrenimi
                </p>
              </div>
            </div>

            <p style={{
              fontSize: "18px",
              lineHeight: "1.8",
              margin: "0 0 32px 0",
              color: "#cbd5e1",
              opacity: "0.9",
              fontWeight: "400"
            }}>
              TypeScript ile güçlendirilmiş, etkileşimli React öğrenme deneyimi.
              Modern web teknolojileriyle geleceğe hazır olun.
            </p>

            {/* Enhanced Social & Action Buttons */}
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              marginBottom: "32px"
            }}>
              {[
                { id: 'docs', icon: '📚', label: 'Dokümantasyon', color: '#10b981', hoverColor: '#059669' },
                { id: 'github', icon: '💻', label: 'GitHub', color: '#3b82f6', hoverColor: '#2563eb' },
                { id: 'discord', icon: '💬', label: 'Discord', color: '#8b5cf6', hoverColor: '#7c3aed' },
                { id: 'twitter', icon: '🐦', label: 'Twitter', color: '#06b6d4', hoverColor: '#0891b2' },
                { id: 'youtube', icon: '📺', label: 'YouTube', color: '#ef4444', hoverColor: '#dc2626' },
                { id: 'linkedin', icon: '💼', label: 'LinkedIn', color: '#0ea5e9', hoverColor: '#0284c7' }
              ].map((button) => (
                <div
                  key={button.id}
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "16px",
                    background: `linear-gradient(135deg, ${button.color} 0%, ${button.hoverColor} 100%)`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: hoveredButton === button.id
                      ? `0 12px 35px rgba(${button.color.replace('#', '').match(/.{2}/g)?.map(x => parseInt(x, 16)).join(', ')}, 0.4)`
                      : `0 8px 25px rgba(${button.color.replace('#', '').match(/.{2}/g)?.map(x => parseInt(x, 16)).join(', ')}, 0.3)`,
                    transform: hoveredButton === button.id ? "translateY(-8px) scale(1.1)" : "translateY(0) scale(1)",
                    position: "relative",
                    overflow: "hidden"
                  }}
                  onMouseOver={() => setHoveredButton(button.id)}
                  onMouseOut={() => setHoveredButton(null)}
                  onClick={() => handleButtonClick(button.id)}
                >
                  {/* Ripple Effect */}
                  <div style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: clickedButton === button.id ? "100px" : "0px",
                    height: clickedButton === button.id ? "100px" : "0px",
                    background: "rgba(255, 255, 255, 0.3)",
                    borderRadius: "50%",
                    transform: "translate(-50%, -50%)",
                    transition: "all 0.4s ease",
                    pointerEvents: "none"
                  }} />

                  <span style={{
                    fontSize: "20px",
                    zIndex: 1,
                    animation: clickedButton === button.id ? 'bounce 0.3s ease' : 'none'
                  }}>
                    {button.icon}
                  </span>
                  <span style={{
                    fontSize: "9px",
                    fontWeight: "700",
                    marginTop: "2px",
                    zIndex: 1,
                    opacity: hoveredButton === button.id ? 1 : 0.8,
                    transition: "opacity 0.3s ease"
                  }}>
                    {button.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div style={{
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "16px",
              padding: "24px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)"
            }}>
              <h4 style={{
                fontSize: "16px",
                fontWeight: "700",
                margin: "0 0 12px 0",
                color: "#ffffff"
              }}>
                📧 Güncellemeleri Takip Edin
              </h4>
              <form onSubmit={(e) => {
                e.preventDefault();
                const email = (e.target as HTMLFormElement).email.value;
                if (email) {
                  alert(`✅ ${email} adresi başarıyla kaydedildi!`);
                  (e.target as HTMLFormElement).reset();
                }
              }}>
                <div style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center"
                }}>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-posta adresiniz"
                    required
                    style={{
                      flex: 1,
                      padding: "12px 16px",
                      borderRadius: "12px",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      background: "rgba(255, 255, 255, 0.1)",
                      color: "#ffffff",
                      fontSize: "14px",
                      outline: "none",
                      transition: "all 0.3s ease",
                      backdropFilter: "blur(5px)"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "rgba(102, 126, 234, 0.5)";
                      e.target.style.boxShadow = "0 0 20px rgba(102, 126, 234, 0.2)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: "12px 20px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "white",
                      border: "none",
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      boxShadow: "0 8px 25px rgba(102, 126, 234, 0.3)"
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 12px 35px rgba(102, 126, 234, 0.4)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 8px 25px rgba(102, 126, 234, 0.3)";
                    }}
                  >
                    Abone Ol
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Features Section */}
          <div>
            <h4 style={{
              fontSize: "20px",
              fontWeight: "800",
              margin: "0 0 24px 0",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              gap: "12px"
            }}>
              <span style={{ fontSize: "24px" }}>🚀</span>
              Platform Özellikleri
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { icon: '🎯', title: 'İnteraktif Quiz Testleri', desc: 'Anında geri bildirim' },
                { icon: '🔷', title: 'TypeScript Desteği', desc: 'Tip güvenliği' },
                { icon: '🌍', title: 'Gerçek Dünya Örnekleri', desc: 'Pratik projeler' },
                { icon: '🎨', title: 'Modern UI Tasarımı', desc: 'Responsive tasarım' },
                { icon: '⚡', title: 'Hızlı Öğrenme', desc: 'Optimize edilmiş içerik' },
                { icon: '📱', title: 'Mobil Uyumlu', desc: 'Tüm cihazlarda' }
              ].map((feature, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    padding: "16px",
                    background: hoveredButton === `feature-${index}` ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.05)",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    transform: hoveredButton === `feature-${index}` ? "translateX(8px)" : "translateX(0)"
                  }}
                  onMouseOver={() => setHoveredButton(`feature-${index}`)}
                  onMouseOut={() => setHoveredButton(null)}
                >
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    animation: hoveredButton === `feature-${index}` ? 'pulse 1s infinite' : 'none'
                  }}>
                    <span style={{ fontSize: "18px" }}>{feature.icon}</span>
                  </div>
                  <div>
                    <h5 style={{
                      fontSize: "16px",
                      fontWeight: "700",
                      margin: "0 0 4px 0",
                      color: "#ffffff"
                    }}>
                      {feature.title}
                    </h5>
                    <p style={{
                      fontSize: "14px",
                      margin: "0",
                      color: "#cbd5e1",
                      opacity: "0.9"
                    }}>
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Course Topics & Quick Links */}
          <div>
            <h4 style={{
              fontSize: "20px",
              fontWeight: "800",
              margin: "0 0 24px 0",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              gap: "12px"
            }}>
              <span style={{ fontSize: "24px" }}>📖</span>
              Ders Konuları
            </h4>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "32px"
            }}>
              {[
                'React Temelleri',
                'TSX ve TypeScript',
                'Hooks & State',
                'Component Mimarisi',
                'Modern Patterns',
                'Best Practices'
              ].map((topic, index) => (
                <div
                  key={index}
                  style={{
                    padding: "12px 16px",
                    background: hoveredButton === `topic-${index}` ? "rgba(102, 126, 234, 0.2)" : "rgba(255, 255, 255, 0.05)",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    transform: hoveredButton === `topic-${index}` ? "scale(1.05)" : "scale(1)",
                    textAlign: "center"
                  }}
                  onMouseOver={() => setHoveredButton(`topic-${index}`)}
                  onMouseOut={() => setHoveredButton(null)}
                  onClick={() => handleButtonClick(`topic-${index}`)}
                >
                  <span style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#cbd5e1",
                    animation: clickedButton === `topic-${index}` ? 'bounce 0.3s ease' : 'none'
                  }}>
                    {topic}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}>
              <button
                onClick={() => {
                  alert('🎉 Ücretsiz eğitim programına hoş geldiniz!\n\nKursa başlamak için lütfen kayıt formunu doldurun.');
                  handleButtonClick('free-start');
                }}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  color: "white",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: "700",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 25px rgba(16, 185, 129, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 12px 35px rgba(16, 185, 129, 0.4)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(16, 185, 129, 0.3)";
                }}
              >
                <span>🎓</span>
                Ücretsiz Başla
              </button>

              <button
                onClick={() => {
                  alert('📋 Demo talebiniz alındı!\n\nEn kısa sürede sizinle iletişime geçeceğiz.');
                  handleButtonClick('demo-request');
                }}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "12px",
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "white",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  backdropFilter: "blur(10px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span>📋</span>
                Demo İste
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{
          borderTop: "1px solid rgba(148, 163, 184, 0.3)",
          paddingTop: "32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px"
        }}>
          <p style={{
            fontSize: "14px",
            color: "#94a3b8",
            margin: "0",
            fontWeight: "500"
          }}>
            © 2024 React Eğitim Platformu. Modern web geliştirme öğrenimi için tasarlandı.
          </p>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap"
          }}>
            {[
              { label: 'Gizlilik', icon: '🔒' },
              { label: 'Koşullar', icon: '📄' },
              { label: 'İletişim', icon: '📧' },
              { label: 'Destek', icon: '💬' }
            ].map((link, index) => (
              <span
                key={index}
                onClick={() => {
                  alert(`${link.icon} ${link.label} sayfası açılıyor...`);
                  handleButtonClick(`footer-link-${index}`);
                }}
                style={{
                  fontSize: "13px",
                  color: "#cbd5e1",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "6px 10px",
                  borderRadius: "6px"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = "#ffffff";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = "#cbd5e1";
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span>{link.icon}</span>
                {link.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;