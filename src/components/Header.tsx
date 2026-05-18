const Header = () => {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #06b6d4 0%, #10b981 50%, #059669 100%)',
      color: 'white',
      padding: '48px 36px',
      boxShadow: '0 25px 80px rgba(6, 182, 212, 0.25)',
      borderBottom: '1px solid rgba(255,255,255,0.15)',
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(20px)'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-30px',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(16, 185, 129, 0.1) 50%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-40px',
        left: '-20px',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(16, 185, 129, 0.08) 50%, transparent 65%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(5, 150, 105, 0.1) 0%, rgba(255, 255, 255, 0.08) 50%, transparent 60%)',
        borderRadius: '50%',
        animation: 'float 10s ease-in-out infinite',
        pointerEvents: 'none'
      }} />

      {/* CSS Animation Styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(6, 182, 212, 0.4); }
          50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '24px',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{ maxWidth: '720px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: '900',
            margin: '0 0 12px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            background: 'linear-gradient(135deg, #ffffff 0%, #e0f2fe 50%, #f0fdf4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 40px rgba(255, 255, 255, 0.5)',
            letterSpacing: '-0.02em'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.9) 50%, rgba(6, 182, 212, 0.1) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.2)',
              animation: 'glow 3s ease-in-out infinite'
            }}>
              <span style={{ fontSize: '32px' }}>🚀</span>
            </div>
            React Eğitim Platformu
          </h1>
          <p style={{
            fontSize: '18px',
            margin: '0',
            opacity: '0.9',
            lineHeight: '1.6',
            fontWeight: '400',
            color: 'rgba(255, 255, 255, 0.95)'
          }}>
            Modern web geliştirme yolculuğunuza başlayın. TypeScript ile güçlendirilmiş, etkileşimli öğrenme deneyimi.
          </p>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '12px 20px',
            borderRadius: '50px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #06b6d4 0%, #10b981 100%)',
              animation: 'pulse 2s infinite'
            }} />
            <span style={{
              fontSize: '14px',
              fontWeight: '600',
              color: 'rgba(255, 255, 255, 0.9)'
            }}>
              Canlı Öğrenme
            </span>
          </div>

          <button style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            padding: '14px 28px',
            borderRadius: '50px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.25)';
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.2) 100%)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%)';
          }}>
            🚀 Başla
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;