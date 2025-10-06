import { useState } from "react";
import Header from "./components/Header";
import RoadmapGenerator from "./components/RoadmapGenerator";
import CurrentLearning from "./components/CurrentLearning";
import ProgressDashboard from "./components/ProgressDashboard";
import { RoadmapProvider } from "./contexts/RoadmapContext";
import Auth from "./components/Auth";

function App() {
  const [activeTab, setActiveTab] = useState("generate");

  const renderContent = () => {
    switch (activeTab) {
      case "generate":
        return <RoadmapGenerator />;
      case "learning":
        return <CurrentLearning />;
      case "progress":
        return <ProgressDashboard />;
      case "auth":
        return <Auth onLoginSuccess={() => setActiveTab("generate")} />;

      default:
        return <RoadmapGenerator />;
    }
  };

  return (
    <RoadmapProvider>
      <div className="min-h-screen bg-black text-white">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="min-h-[calc(100vh-4rem)]">{renderContent()}</main>
      </div>
    </RoadmapProvider>
  );
}

export default App;
