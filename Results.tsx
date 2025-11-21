import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Results: React.FC = () => {
  const { score, examQuestions, setView, examConfig } = useContext(AppContext);

  const totalQuestions = examQuestions.length;
  const percentage = totalQuestions > 0 ? ((score ?? 0) / totalQuestions) * 100 : 0;
  const strokeDashoffset = 283 * (1 - percentage / 100);

  const getPerformanceMessage = () => {
    if (percentage >= 90) return "أداء استثنائي! أنت نجم العلوم القادم!";
    if (percentage >= 75) return "عمل رائع! استمر في هذا التقدم المذهل.";
    if (percentage >= 50) return "جيد جداً! لديك أساس قوي، والمزيد من المراجعة سيجعلك ممتازاً.";
    return "بداية جيدة! كل رحلة نجاح تبدأ بخطوة، وهذه خطوتك الأولى.";
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-2xl shadow-blue-500/10 border border-gray-200 text-center transform hover:scale-[1.02] transition-transform duration-300">
        <h2 className="text-3xl font-extrabold text-blue-800 mb-2">نتيجة الامتحان</h2>
        <p className="text-lg text-gray-500 mb-8">لقد أكملت امتحان: <span className="font-semibold text-gray-700">{examConfig?.title}</span></p>

        <div className="my-8 flex justify-center">
            <div className="relative w-48 h-48">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                    {/* Background circle */}
                    <circle
                        className="text-gray-200"
                        strokeWidth="10"
                        stroke="currentColor"
                        fill="transparent"
                        r="45"
                        cx="50"
                        cy="50"
                    />
                    {/* Progress circle */}
                    <circle
                        className="text-blue-500"
                        strokeWidth="10"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="45"
                        cx="50"
                        cy="50"
                        strokeDasharray="283"
                        strokeDashoffset={strokeDashoffset}
                        transform="rotate(-90 50 50)"
                    />
                     <text x="50" y="52" className="text-3xl font-bold text-gray-800" textAnchor="middle" alignmentBaseline="middle">
                        {percentage.toFixed(0)}%
                    </text>
                </svg>
            </div>
        </div>

        <div className="mb-8">
             <div dir="ltr" className="text-5xl font-bold text-gray-800 mb-2 text-center">
                {score} <span className="text-3xl text-gray-400">/ {totalQuestions}</span>
            </div>
             <p className="text-lg font-semibold text-gray-600">إجابة صحيحة</p>
        </div>
        
        <p className="text-xl font-semibold text-gray-800 mb-10 p-4 bg-slate-50 rounded-lg">{getPerformanceMessage()}</p>

        <button
          onClick={() => setView('dashboard')}
          className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3 px-10 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all transform hover:-translate-y-1 shadow-lg"
        >
          العودة إلى لوحة التحكم
        </button>
      </div>
    </div>
  );
};

export default Results;