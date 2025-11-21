import React, { useState, useEffect, useContext, useCallback } from 'react';
import { AppContext } from '../context/AppContext';
import { generateExam as getExamQuestions } from '../services/geminiService';
import { Question } from '../types';
import Spinner from './Spinner';

const Exam: React.FC = () => {
  const {
    examConfig,
    setView,
    setScore,
    examQuestions,
    setExamQuestions,
    studentAnswers,
    setStudentAnswers,
  } = useContext(AppContext);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    if (!examConfig || examQuestions.length > 0) return;
    setLoading(true);
    setError(null);
    try {
      const questions = await getExamQuestions(examConfig);
      if (questions.length === 0) {
        setError('لم يتمكن الذكاء الاصطناعي من إنشاء أسئلة لهذا الموضوع. حاول مرة أخرى.');
      } else {
        setExamQuestions(questions);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'حدث خطأ غير متوقع.';
      setError(`حدث خطأ أثناء تحضير الامتحان: ${errorMessage}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [examConfig, examQuestions.length, setExamQuestions]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = new Map(studentAnswers);
    newAnswers.set(currentQuestionIndex, optionIndex);
    setStudentAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentQuestionIndex < examQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const finishExam = async () => {
    if(!examConfig) return;
    let score = 0;
    examQuestions.forEach((q, index) => {
      if (studentAnswers.get(index) === q.correctAnswerIndex) {
        score++;
      }
    });
    setScore(score);
    setView('results');
  };

  if (loading && examQuestions.length === 0) {
    return (
      <div className="text-center p-10 bg-white rounded-2xl shadow-xl border flex flex-col items-center justify-center min-h-[50vh]">
        <Spinner />
        <h2 className="text-2xl font-bold mt-6 text-gray-800">جاري تحضير امتحان فريد لك...</h2>
        <p className="text-gray-600 mt-2">يتم الآن توليد الأسئلة بواسطة الذكاء الاصطناعي. قد يستغرق هذا بعض الوقت...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-600 font-bold bg-white/80 p-8 rounded-2xl shadow-xl border border-red-200">{error}</div>;
  }

  if (examQuestions.length === 0) {
    return <div className="text-center text-gray-500 font-bold bg-white p-8 rounded-2xl shadow-lg">لا توجد أسئلة متاحة.</div>;
  }

  const currentQuestion: Question = examQuestions[currentQuestionIndex];
  const selectedAnswer = studentAnswers.get(currentQuestionIndex);
  const progressPercentage = ((currentQuestionIndex + 1) / examQuestions.length) * 100;

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-200/80">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-blue-800">{examConfig?.title}</h3>
          <span className="text-sm font-semibold bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full">
            {currentQuestionIndex + 1} / {examQuestions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div className="bg-blue-500 h-3 rounded-full transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>

      <div className="mb-8 p-4 bg-slate-50 rounded-lg min-h-[120px] flex items-center">
        <p className="text-xl md:text-2xl font-bold text-gray-800 text-right leading-relaxed">{currentQuestion.questionText}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(index)}
            className={`w-full text-right p-4 rounded-lg border-2 transition-all text-lg font-semibold
              ${selectedAnswer === index
                ? 'bg-blue-100 border-blue-500 ring-2 ring-blue-400 text-blue-800'
                : 'bg-white border-gray-300 hover:bg-gray-100 hover:border-blue-400 text-gray-700'
              }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center flex-wrap gap-4 pt-4 border-t border-gray-200">
        <button
          onClick={goToPrevious}
          disabled={currentQuestionIndex === 0}
          className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition"
        >
          السابق
        </button>

        {currentQuestionIndex === examQuestions.length - 1 ? (
          <button
            onClick={finishExam}
            className="bg-red-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-600 transition-all transform hover:scale-105 shadow-md"
          >
           {loading ? <Spinner /> : 'إنهاء وتسليم الإجابات'}
          </button>
        ) : (
          <button
            onClick={goToNext}
            className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition"
          >
            التالي
          </button>
        )}
      </div>
    </div>
  );
};

export default Exam;