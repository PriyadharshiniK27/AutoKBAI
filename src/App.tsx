import { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Cpu, 
  Settings, 
  PlusCircle, 
  Search, 
  Bell, 
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { mockArticles, mockConversations } from './data/mockData';
import { KBArticle, Conversation } from './types';

// Sub-components
import DashboardView from './components/DashboardView';
import KnowledgeBaseView from './components/KnowledgeBaseView';
import ProcessorView from './components/ProcessorView';
import AdminView from './components/AdminView';

type View = 'dashboard' | 'kb' | 'processor' | 'admin';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [articles, setArticles] = useState<KBArticle[]>(mockArticles);
  const [conversations] = useState<Conversation[]>(mockConversations);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'kb', label: 'Knowledge Base', icon: BookOpen },
    { id: 'processor', label: 'AI Processor', icon: Cpu },
    { id: 'admin', label: 'Admin Panel', icon: Settings },
  ];

  const handleAddArticle = (newArticle: KBArticle) => {
    setArticles(prev => [newArticle, ...prev]);
  };

  return (
    <div className="flex h-screen bg-[#F8F9FB] text-[#1A1C1E] font-sans selection:bg-blue-100">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } border-r border-gray-200 bg-white transition-all duration-300 ease-in-out flex flex-col z-50`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
            <Cpu className="text-white w-5 h-5" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight whitespace-nowrap">AutoKB AI</span>}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as View)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                currentView === item.id 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${currentView === item.id ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
              {isSidebarOpen && <span className="font-medium whitespace-nowrap">{item.label}</span>}
              {currentView === item.id && isSidebarOpen && (
                <motion.div 
                  layoutId="activeNav"
                  className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className={`flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors ${!isSidebarOpen && 'justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
              PS
            </div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold truncate">Priya Sakthi</p>
                <p className="text-xs text-gray-500 truncate">Admin</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-semibold capitalize">{currentView.replace('-', ' ')}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Search everything..." 
                className="pl-10 w-64 bg-gray-50 border-none focus-visible:ring-1 focus-visible:ring-blue-500/20"
              />
            </div>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 text-gray-500" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl gap-2 shadow-lg shadow-blue-500/20">
              <PlusCircle className="w-4 h-4" />
              New Article
            </Button>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {currentView === 'dashboard' && <DashboardView articles={articles} conversations={conversations} />}
              {currentView === 'kb' && <KnowledgeBaseView articles={articles} />}
              {currentView === 'processor' && <ProcessorView onArticleGenerated={handleAddArticle} />}
              {currentView === 'admin' && <AdminView articles={articles} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
