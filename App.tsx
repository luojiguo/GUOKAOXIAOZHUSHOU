
import React, { useState, useEffect } from 'react';
import { EXAM_SECTIONS } from './constants';
import { ExamSection } from './types';
import SectionCard from './components/SectionCard';
import AIPlanGenerator from './components/AIPlanGenerator';
import PracticeView from './components/PracticeView';
import RealPaperSection from './components/RealPaperSection';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roadmap' | 'ai' | 'practice' | 'gx_real'>('roadmap');
  const [activeSection, setActiveSection] = useState<ExamSection | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  const handleStartPractice = (section: ExamSection) => {
    setActiveSection(section);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToRoadmap = () => {
    // 如果是从真题库进入的，返回真题库，否则返回路线图
    if (activeSection?.region === '广西') {
      setActiveTab('gx_real');
    } else {
      setActiveTab('roadmap');
    }
    setActiveSection(null);
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''} transition-colors duration-300`}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20 transition-colors duration-300">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-red-600 text-white p-1.5 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-slate-100 dark:to-slate-400">
                国考上岸助手
              </h1>
            </div>

            <div className="flex items-center space-x-2">
              <nav className="hidden lg:flex space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl transition-colors duration-300">
                <button 
                  onClick={() => {setActiveTab('roadmap'); setActiveSection(null);}}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'roadmap' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
                >
                  备考路线图
                </button>
                <button 
                  onClick={() => {setActiveTab('gx_real'); setActiveSection(null);}}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'gx_real' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
                >
                  广西真题
                </button>
                <button 
                  onClick={() => setActiveTab('ai')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'ai' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
                >
                  AI 智能规划
                </button>
              </nav>

              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300 text-slate-600 dark:text-slate-400"
              >
                {isDarkMode ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.364l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                )}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          {activeTab === 'roadmap' && (
            <div className="space-y-12 animate-in fade-in duration-500">
              <section className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">小白如何开启国考之路？</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
                  作为初学者，面对海量的知识点往往无从下手。我们建议遵循<span className="font-bold text-red-600 dark:text-red-500">“由易入难、性价比优先”</span>的原则。
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {EXAM_SECTIONS.map((section) => (
                  <SectionCard 
                    key={section.id} 
                    section={section} 
                    onStartPractice={handleStartPractice}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gx_real' && (
            <RealPaperSection onStartPractice={handleStartPractice} />
          )}

          {activeTab === 'ai' && <AIPlanGenerator />}

          {activeTab === 'practice' && activeSection && (
            <PracticeView section={activeSection} onBack={handleBackToRoadmap} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
