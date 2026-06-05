import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { WorldviewSection } from './components/WorldviewSection';
import { BellMansionSection } from './components/BellMansionSection';
import { NPCSection } from './components/NPCSection';

export default function App() {
  const [activeTab, setActiveTab] = useState('worldview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'worldview': return <WorldviewSection />;
      case 'mansion': return <BellMansionSection />;
      case 'npcs': return <NPCSection />;
      default: return <WorldviewSection />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-indigo-500/30">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isOpen={isSidebarOpen} 
          setIsOpen={setIsSidebarOpen} 
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          
          {/* Mobile Header */}
          <header className="lg:hidden flex items-center justify-between p-4 border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md z-10">
            <h1 className="font-serif text-lg text-neutral-100">계절의 문</h1>
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -mr-2 text-neutral-400 hover:text-neutral-100 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </header>

          {/* Scrollable Content */}
          <main className="flex-1 overflow-y-auto w-full">
            <div className="max-w-5xl mx-auto p-6 md:p-10 lg:p-12 pb-24 h-full">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
