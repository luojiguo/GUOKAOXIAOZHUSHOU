
import React, { useState, useEffect } from 'react';
import { ExamSection, Question } from '../types';

interface PracticeViewProps {
  section: ExamSection;
  onBack: () => void;
}

const PracticeView: React.FC<PracticeViewProps> = ({ section, onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime] = useState(Date.now());
  const [duration, setDuration] = useState(0);

  const questions = section.questions;
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (isFinished) {
      setDuration(Math.floor((Date.now() - startTime) / 1000));
    }
  }, [isFinished, startTime]);

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsFinished(true);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}分${s}秒`;
  };

  if (isFinished) {
    const accuracy = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto py-8 px-4 animate-in fade-in zoom-in duration-500">
        <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-blue-500/10 border border-slate-100 dark:border-slate-800 text-center relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
          
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 dark:bg-blue-900/20 mb-6 text-4xl">
            {accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '💪'}
          </div>
          
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 italic">练习完成！</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium">您已完成 <span className="text-blue-600 dark:text-blue-400 font-bold">{section.name}</span></p>
          
          <div className="grid grid-cols-3 gap-4 mb-10">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">最终得分</div>
              <div className="text-2xl font-black text-blue-600 dark:text-blue-400">{score}<span className="text-sm text-slate-400 font-normal ml-0.5">/{questions.length}</span></div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">正确率</div>
              <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{accuracy}%</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">练习耗时</div>
              <div className="text-lg font-black text-slate-700 dark:text-slate-200 mt-1">{formatTime(duration)}</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onBack}
              className="flex-1 py-4 bg-slate-900 dark:bg-blue-600 text-white rounded-2xl font-bold hover:opacity-90 transition-all shadow-xl shadow-slate-200 dark:shadow-none active:scale-[0.98]"
            >
              返回首页
            </button>
            <button 
              onClick={() => {
                setCurrentIndex(0);
                setSelectedOption(null);
                setShowExplanation(false);
                setScore(0);
                setIsFinished(false);
              }}
              className="flex-1 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-2 border-slate-100 dark:border-slate-700 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-[0.98]"
            >
              重新开始
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      {/* 顶部导航 */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group px-3 py-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-900 font-bold text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          退出练习
        </button>
        
        <div className="flex items-center space-x-4">
          <div className="hidden sm:block text-right">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{section.name}</div>
            <div className="text-xs font-bold text-slate-900 dark:text-slate-100">正在进行：第 {currentIndex + 1} / {questions.length} 题</div>
          </div>
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg className="w-10 h-10 transform -rotate-90">
              <circle className="text-slate-200 dark:text-slate-800" strokeWidth="2" stroke="currentColor" fill="transparent" r="18" cx="20" cy="20" />
              <circle className="text-blue-600" strokeWidth="2" strokeDasharray={2 * Math.PI * 18} strokeDashoffset={2 * Math.PI * 18 * (1 - (currentIndex + 1) / questions.length)} strokeLinecap="round" stroke="currentColor" fill="transparent" r="18" cx="20" cy="20" />
            </svg>
            <span className="absolute text-[9px] font-black text-blue-600">{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
          </div>
        </div>
      </div>

      {/* 答题主体 */}
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden min-h-[450px] flex flex-col transition-all duration-300">
        <div className="p-6 md:p-10 flex-grow">
          {/* 题型标签 */}
          <div className="mb-6 flex items-center justify-between">
            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-wider rounded-lg border border-blue-100 dark:border-blue-800">
              单项选择题
            </span>
          </div>

          <div className="animate-in fade-in slide-in-from-right-4 duration-500" key={currentIndex}>
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {currentQuestion.text}
              </h3>
            </div>

            {/* 视觉素材（如果有） */}
            {currentQuestion.imageUri && (
              <div className="mb-8 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-center group overflow-hidden">
                <img 
                  src={currentQuestion.imageUri} 
                  alt="题目素材" 
                  className="max-w-full h-auto max-h-[260px] rounded-xl shadow-sm object-contain"
                />
              </div>
            )}

            {/* 选项列表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((option, idx) => {
                const isCorrect = idx === currentQuestion.correctAnswer;
                const isSelected = idx === selectedOption;
                
                let containerClass = "relative flex items-center p-4.5 rounded-xl border-2 transition-all duration-200 text-left group ";
                
                if (selectedOption === null) {
                  containerClass += "border-slate-50 dark:border-slate-800 hover:border-blue-500 hover:shadow-md hover:shadow-blue-500/5 bg-slate-50 dark:bg-slate-800/50 active:scale-[0.99]";
                } else {
                  if (isCorrect) {
                    containerClass += "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400";
                  } else if (isSelected) {
                    containerClass += "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400";
                  } else {
                    containerClass += "border-transparent opacity-40 scale-[0.98]";
                  }
                }

                return (
                  <button 
                    key={idx} 
                    disabled={selectedOption !== null}
                    onClick={() => handleOptionSelect(idx)}
                    className={containerClass}
                  >
                    <div className={`w-9 h-9 flex-shrink-0 rounded-lg flex items-center justify-center font-black text-sm mr-4 transition-colors ${selectedOption === null ? 'bg-white dark:bg-slate-700 text-slate-400 group-hover:bg-blue-500 group-hover:text-white' : (isCorrect ? 'bg-green-500 text-white' : (isSelected ? 'bg-red-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'))}`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className="text-[15px] font-bold leading-tight py-1">{option}</span>
                    
                    {selectedOption !== null && isCorrect && (
                      <div className="absolute right-4 animate-in zoom-in duration-300">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 底部反馈区 */}
        {showExplanation && (
          <div className="p-6 md:p-10 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-700 animate-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-start mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mr-4 ${selectedOption === currentQuestion.correctAnswer ? 'bg-green-100 dark:bg-green-900/40 text-green-600' : 'bg-red-100 dark:bg-red-900/40 text-red-600'}`}>
                  {selectedOption === currentQuestion.correctAnswer ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
                  )}
                </div>
                <div>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white mb-0.5">
                    {selectedOption === currentQuestion.correctAnswer ? '回答正确' : '回答错误'}
                  </h4>
                  <p className="text-sm text-slate-500 font-medium">正确选项是：<span className="text-blue-600 dark:text-blue-400 font-bold">{String.fromCharCode(65 + currentQuestion.correctAnswer)}</span></p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 mb-8">
                <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">深度解析</h5>
                <p className="text-[14px] text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  {currentQuestion.explanation}
                </p>
              </div>

              <button 
                onClick={handleNext}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] flex items-center justify-center space-x-2"
              >
                <span>{currentIndex === questions.length - 1 ? '结束练习' : '下一题'}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PracticeView;
