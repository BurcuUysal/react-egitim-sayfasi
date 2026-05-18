import { useState } from "react";
import { lessons } from "./data/lessons";
import type { Lesson } from "./types/Lesson";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import Footer from "./components/Footer";

function App() {
  const [selected, setSelected] = useState<Lesson | null>(lessons[0]);
  const [activeTab, setActiveTab] = useState<string>("overview");

  return (
    <div style={{
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif",
      minHeight: "100vh",
      color: "#0f172a",
      background: "linear-gradient(180deg, #f8fbff 0%, #eef7ff 100%)",
      position: "relative",
      display: "flex",
      flexDirection: "column"
    }}>
      <Header />

      <main style={{
        position: "relative",
        zIndex: 1,
        padding: "28px 20px 40px",
        maxWidth: "1480px",
        margin: "0 auto",
        width: "100%",
        flex: 1 // Sayfa içeriği az bile olsa Footer'ı en alta iter
      }}>
        <section style={{
          display: "grid",
          // Content geniş (1fr), Sidebar sabit (380px)
          gridTemplateColumns: "1fr 380px",
          gap: "32px",
          alignItems: "start" // İçerikler kendi boyunda kalsın, zorla uzamasın
        }}>
          {/* İÇERİK ALANI */}
          <div style={{ minWidth: 0 }}>
            <Content 
              lesson={selected} 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
          </div>

          {/* SİDEBAR (KATALOG) ALANI */}
          <aside style={{ 
            position: "sticky", // Sayfa kaysa bile katalog yukarıda asılı kalır
            top: "20px", 
            display: "flex", 
            flexDirection: "column", 
            gap: "26px" 
          }}>
            <Sidebar
              lessons={lessons}
              selected={selected}
              onSelect={(l: Lesson, tab?: string) => {
                setSelected(l);
                if (tab) setActiveTab(tab);
                else setActiveTab("overview");
              }}
            />
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;