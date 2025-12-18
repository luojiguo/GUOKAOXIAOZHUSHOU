
import React, { useState } from 'react';
import { generateStudyPlan } from '../services/geminiService';
import { UserProfile, AIRootResponse } from '../types';

const AIPlanGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AIRootResponse | null>(null);
  const [profile, setProfile] = useState<UserProfile>({
    dailyTime: 2,
    background: '',
    examDate: '2025-11-25',
    strengths: []
  });

  const handleGenerate = async () => {
    if (!profile.background) {
      alert("请输入你的背景信息，如：法学本科、在职职场人等");
      return;
    }
    setLoading(true);
    try {
      const result = await generateStudyPlan(profile);
      setPlan(result);
    } catch (err) {
      console.error(err);
      alert("生成计划失败，请检查网络或稍后再试。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl dark:shadow-slate-950/50 p-8 max-w-4xl mx-auto border border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">AI 定制备考方案</h2>
        <p className="text-slate-500 dark:text-slate-400">根据你的时间、专业背景定制最科学的学习路线</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">背景情况 (专业/职业)</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
            placeholder="如：会计学大四、法律转行、理科生"
            value={profile.background}
            onChange={(e) => setProfile({...profile, background: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">每天可用学习时间 (小时)</label>
          <input 
            type="number" 
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
            min="1" max="16"
            value={profile.dailyTime}
            onChange={(e) => setProfile({...profile, dailyTime: parseInt(e.target.value)})}
          />
        </div>
      </div>

      <button 
        onClick={handleGenerate}
        disabled={loading}
        className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all transform active:scale-95 ${loading ? 'bg-slate-400 dark:bg-slate-700' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-blue-200 dark:hover:shadow-blue-900/20'}`}
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            正在深度解析你的需求...
          </span>
        ) : '开始一键生成我的专属计划'}
      </button>

      {plan && (
        <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-2">👨‍🏫 AI 专家建议</h3>
            <p className="text-blue-900 dark:text-blue-200 leading-relaxed whitespace-pre-wrap">{plan.advice}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plan.stages.map((stage, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="bg-white dark:bg-slate-700 w-10 h-10 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold mb-4 shadow-sm">
                  {idx + 1}
                </div>
                <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-1">{stage.title}</h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-3">{stage.duration}</p>
                <div className="space-y-2 mb-4">
                  {stage.focus.map((f, i) => (
                    <div key={i} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                      <span className="w-1.5 h-1.5 bg-blue-400 dark:bg-blue-500 rounded-full mr-2"></span>
                      {f}
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 block mb-1">推荐资源:</span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">{stage.resources}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIPlanGenerator;
