
import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { CURRICULUM } from '../constants';
import { Term, Unit } from '../types';

const Dashboard: React.FC = () => {
  const { setView, setExamConfig } = useContext(AppContext);

  const startExam = (type: 'Lesson' | 'Unit', title: string) => {
    const isUnitExam = type === 'Unit';
    setExamConfig({
      type,
      title,
      questionCount: isUnitExam ? 200 : 100,
      hardQuestions: isUnitExam ? 40 : 20, // This is proportional but not used by local service
    });
    setView('exam');
  };

  return (
    <div className="space-y-12 pb-10">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-800">لوحة التحكم</h2>
        <p className="text-md text-gray-500 mt-2">اختر الدرس أو الوحدة التي تريد بدء الامتحان عليها.</p>
      </div>

      {CURRICULUM.map((term: Term, termIndex: number) => (
        <div key={termIndex} className="space-y-8">
          <div className="relative text-center">
            <hr className="absolute top-1/2 left-0 w-full border-t border-gray-200" />
            <h2 className="relative inline-block bg-slate-100 px-6 text-2xl font-bold text-gray-700">{term.termTitle}</h2>
          </div>
          {term.units.map((unit: Unit, unitIndex: number) => (
            <div key={unitIndex} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/80 transform hover:scale-[1.02] transition-transform duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-6 pb-4 border-b-2 border-gray-100">
                <h3 className="text-xl font-bold text-blue-800 mb-3 sm:mb-0">{unit.title}</h3>
                <button
                  onClick={() => startExam('Unit', unit.title)}
                  className="bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-all transform hover:-translate-y-0.5 shadow-md hover:shadow-lg w-full sm:w-auto"
                >
                  امتحان شامل على الوحدة
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {unit.lessons.map((lesson, lessonIndex) => (
                  <div key={lessonIndex} className="bg-slate-50 p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:border-blue-400 transition-colors">
                    <h4 className="font-semibold text-gray-700 mb-4 h-12">{lesson.title}</h4>
                    <button
                      onClick={() => startExam('Lesson', `${unit.title} - ${lesson.title}`)}
                      className="w-full bg-teal-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-teal-600 transition-all shadow hover:shadow-md"
                    >
                      ابدأ امتحان الدرس
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
