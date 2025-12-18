
import React, { useState } from 'react';
import { ExamSection, Question } from '../types';
import { fetchQuestionsFromCloud } from '../services/geminiService';

interface SectionCardProps {
  section: ExamSection;
  onStartPractice: (section: ExamSection) => void;
}

const QuestionItem: React.FC<{ question: Question; index: number; isCloud?: boolean }> = ({ question, index, isCloud }) => {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${showDetail ? 'ring-2 ring-blue-500/10' : ''} ${isCloud ? 'border-purple-100 dark:border-purple-900/30 bg-purple-50/20 dark:bg-purple-900/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50'}`}>
      <button 
        onClick={() => setShowDetail(!showDetail)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
      >
        <div className="flex items-center space-x-3 overflow-hidden">
          <span className={`flex-shrink-0 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center ${isCloud ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400' : 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400'}`}>
            {index + 1}
          </span>
          <div className="flex items-center space-x-2 overflow-hidden">
            {isCloud && (
              <span className="flex-shrink-0 px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 text-[8px] font-bold uppercase">
                云端
              </span>
            )}
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
              {question.text}
            </span>
          </div>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 text-slate-400 transition-transform ${showDetail ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showDetail && (
        <div className="px-4 pb-4 pt-2 border-t border-slate-50 dark:border-slate-800 animate-in fade-in slide-in-from-top-1 duration-200">
          {/* 图形题视觉展示区 */}
          {question.imageUri && (
            <div className="mb-4 bg-slate-100 dark:bg-slate-800 rounded-lg p-2 flex justify-center border border-slate-200 dark:border-slate-700">
              <img src={question.imageUri} alt="Question Graphic" className="max-h-32 object-contain rounded" />
            </div>
          )}
          
          <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 leading-relaxed font-medium">
            {question.text}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {question.options.map((opt, i) => (
              <div key={i} className={`px-3 py-2 rounded-lg border text-[10px] flex items-center ${i === question.correctAnswer ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 font-bold' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400'}`}>
                <span className="w-4 h-4 rounded-full flex items-center justify-center mr-2 bg-slate-100 dark:bg-slate-700 opacity-60 text-[8px] font-black">{String.fromCharCode(65 + i)}</span>
                {opt}
              </div>
            ))}
          </div>
          <div className={`p-4 rounded-xl border ${isCloud ? 'bg-purple-50/50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-900/20' : 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30'}`}>
            <h5 className={`text-[10px] font-bold mb-2 flex items-center ${isCloud ? 'text-purple-800 dark:text-purple-400' : 'text-blue-800 dark:text-blue-400'}`}>
              <span className="mr-1">💡</span> 深度解析
            </h5>
            <p className={`text-[10px] leading-relaxed ${isCloud ? 'text-purple-700/80 dark:text-purple-300/80' : 'text-blue-700/80 dark:text-blue-300/80'}`}>
              {question.explanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const SectionCard: React.FC<SectionCardProps> = ({ section, onStartPractice }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [cloudQuestions, setCloudQuestions] = useState<Question[]>([]);
  const [isFetching, setIsFetching] = useState(false);

  const handleFetchMore = async () => {
    setIsFetching(true);
    try {
      const more = await fetchQuestionsFromCloud(section.name);
      setCloudQuestions(prev => [...prev, ...more]);
    } catch (e) {
      alert("云端题库暂时繁忙，请稍后再试。");
    } finally {
      setIsFetching(false);
    }
  };

  const allQuestions = [...section.questions, ...cloudQuestions];

  const difficultyColors = {
    Simple: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  return (
    <div className={`bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all duration-500 overflow-hidden ${isExpanded ? 'lg:col-span-3 shadow-xl ring-2 ring-blue-500/20' : 'hover:shadow-md hover:border-blue-200 dark:hover:border-blue-900'}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-4xl">{section.icon}</span>
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{section.name}</h3>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${difficultyColors[section.difficulty]}`}>
                {section.difficulty === 'Simple' ? '入门级' : section.difficulty === 'Medium' ? '进阶级' : '挑战级'}
              </span>
            </div>
          </div>
          <div className="text-slate-200 dark:text-slate-800 font-black text-4xl italic">#0{section.priority}</div>
        </div>
        
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
          {section.description}
        </p>

        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
              {section.commonModules.slice(0, 2).map((m, i) => (
                <div key={i} className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-500 dark:text-slate-400 border border-white dark:border-slate-900">
                  {m}
                </div>
              ))}
              {section.commonModules.length > 2 && <div className="px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-[10px] text-slate-600 dark:text-slate-300 border border-white dark:border-slate-900">...</div>}
            </div>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm font-bold text-blue-600 dark:text-blue-400 flex items-center hover:underline"
            >
              {isExpanded ? '收起详情' : '深度解析手册'}
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <button 
            onClick={() => onStartPractice({...section, questions: allQuestions})}
            className="w-full py-3 bg-slate-900 dark:bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center justify-center space-x-2 hover:opacity-90 transition-all active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            <span>开始练习 ({allQuestions.length}题)</span>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 animate-in slide-in-from-top-2 duration-300">
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="space-y-4">
                <h4 className="flex items-center text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="mr-2 text-blue-500">📚</span> 核心知识点图谱
                </h4>
                <div className="space-y-3">
                  {section.knowledgePoints.map((kp, idx) => (
                    <div key={idx}>
                      <div className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">{kp.title}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{kp.content}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="flex items-center text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="mr-2 text-yellow-500">⚡</span> 小白提分技巧
                </h4>
                <ul className="space-y-2">
                  {section.techniques.map((t, idx) => (
                    <li key={idx} className="flex items-start text-xs text-slate-700 dark:text-slate-300">
                      <span className="w-1 h-1 bg-yellow-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="flex items-center text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="mr-2 text-red-500">🔥</span> 考前必背/公式
                </h4>
                {/* 资料分析特殊公式表展示 */}
                {section.id === 'data' ? (
                  <div className="bg-slate-800 text-white p-4 rounded-xl border border-slate-700 shadow-inner">
                    <h5 className="text-[10px] font-bold text-blue-400 mb-3 uppercase tracking-widest border-b border-slate-700 pb-1">Data Formula Sheet</h5>
                    <div className="space-y-4">
                      <div>
                        <div className="text-[9px] text-slate-400 mb-1">增长相关</div>
                        <p className="text-[11px] font-mono leading-relaxed">
                          基期 = 现期 / (1+r)<br/>
                          量 = 现期 - 基期<br/>
                          r = (现期-基期)/基期
                        </p>
                      </div>
                      <div>
                        <div className="text-[9px] text-slate-400 mb-1">比重/平均数</div>
                        <p className="text-[11px] font-mono leading-relaxed">
                          现期比重 = 部分/整体<br/>
                          r<sub>平均</sub> = (a-b) / (1+b)
                        </p>
                      </div>
                      <div className="pt-2">
                         <div className="text-[9px] text-yellow-500 mb-1">分数转换</div>
                         <p className="text-[10px] text-slate-300 grid grid-cols-2 gap-1">
                           <span>1/7 ≈ 14.3%</span>
                           <span>1/8 = 12.5%</span>
                           <span>1/9 ≈ 11.1%</span>
                           <span>1/11 ≈ 9.1%</span>
                         </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                    <ul className="space-y-2">
                      {section.mustMemorize?.map((m, idx) => (
                        <li key={idx} className="text-[11px] font-mono text-red-700 dark:text-red-400 leading-tight">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="flex items-center text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="mr-2 text-green-500">📦</span> 常用题型模块
                </h4>
                <div className="flex flex-wrap gap-2">
                  {section.commonModules.map((m, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-[10px] font-bold border border-green-100 dark:border-green-900/30">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 增强后的题库区域 */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div>
                  <h4 className="flex items-center text-sm font-bold text-slate-800 dark:text-slate-100 mb-1">
                    <span className="mr-2 text-purple-500">📂</span> 全能题库中心
                    <span className="ml-2 px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/40 text-[10px] text-blue-600 dark:text-blue-400 font-bold">
                      本地: {section.questions.length}
                    </span>
                    {cloudQuestions.length > 0 && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-900/40 text-[10px] text-purple-600 dark:text-purple-400 font-bold">
                        云端: {cloudQuestions.length}
                      </span>
                    )}
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500">已汇集本板块最经典、最新模拟题目供小白研习。</p>
                </div>
                
                <button 
                  onClick={handleFetchMore}
                  disabled={isFetching}
                  className={`px-4 py-2 rounded-lg text-[11px] font-bold flex items-center space-x-2 transition-all ${isFetching ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg shadow-purple-200 dark:shadow-none'}`}
                >
                  {isFetching ? (
                    <>
                      <svg className="animate-spin h-3 w-3 text-slate-400" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>同步云端题库...</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      <span>获取云端真题</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {section.questions.map((q, idx) => (
                  <QuestionItem key={q.id} question={q} index={idx} />
                ))}
                {cloudQuestions.map((q, idx) => (
                  <QuestionItem key={q.id} question={q} index={section.questions.length + idx} isCloud />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SectionCard;
