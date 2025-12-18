
import React from 'react';
import { GUANGXI_REAL_PAPERS } from '../mockGuangxiPapers';
import { ExamSection } from '../types';

interface RealPaperSectionProps {
  onStartPractice: (section: ExamSection) => void;
}

const RealPaperSection: React.FC<RealPaperSectionProps> = ({ onStartPractice }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <section className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 text-xs font-black uppercase tracking-widest mb-6">
          Guangxi Province Real Exams
        </div>
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">广西历年行测真题馆</h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          收录了 <span className="text-cyan-600 font-bold">2020-2025</span> 年广西公务员考试行测全套真题（回忆版）。
          真题是小白了解命题偏好、感受难度的唯一最佳素材。
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GUANGXI_REAL_PAPERS.map((paper) => (
          <div key={paper.id} className="group relative bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-8 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300">
            <div className="absolute top-6 right-8 text-cyan-100 dark:text-slate-800 font-black text-5xl italic transition-colors group-hover:text-cyan-500/10">
              {paper.year}
            </div>
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-cyan-50 dark:bg-cyan-900/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                {paper.icon}
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{paper.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed line-clamp-2">
                {paper.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {paper.tips.map((tip, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-100 dark:border-slate-700">
                    #{tip}
                  </span>
                ))}
              </div>

              <button 
                onClick={() => onStartPractice(paper)}
                className="w-full py-4 bg-cyan-600 hover:bg-cyan-700 text-white rounded-2xl font-bold text-sm shadow-xl shadow-cyan-200 dark:shadow-none transition-all flex items-center justify-center space-x-2 active:scale-95"
              >
                <span>实战模考 ({paper.questions.length}题)</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-cyan-950 rounded-[2.5rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
         <div className="relative z-10 md:w-2/3">
           <h3 className="text-2xl md:text-3xl font-black mb-6">备考广西，你要知道的事</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="text-cyan-400 font-black text-xs uppercase">广西特色 / GX SPECIAL</div>
                <p className="text-sm text-cyan-100 leading-relaxed">广西行测题目通常紧扣区域经济（如中国-东盟博览会、平陆运河等），常识部分需额外关注自治区最新政策。</p>
              </div>
              <div className="space-y-2">
                <div className="text-cyan-400 font-black text-xs uppercase">真题建议 / STUDY ADVICE</div>
                <p className="text-sm text-cyan-100 leading-relaxed">建议将近3年的真题留到考前最后两周进行全流程模拟，提前适应广西卷的排版风格和题目语感。</p>
              </div>
           </div>
         </div>
         <div className="absolute -bottom-20 -right-20 opacity-5">
           <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="40" />
           </svg>
         </div>
      </div>
    </div>
  );
};

export default RealPaperSection;
