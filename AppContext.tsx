import React, { createContext, useState, ReactNode } from 'react';
import { Student, View, ExamConfig, Question } from '../types';

interface AppContextType {
  student: Student | null;
  login: (student: Student) => void;
  logout: () => void;
  view: View;
  setView: (view: View) => void;
  examConfig: ExamConfig | null;
  setExamConfig: (config: ExamConfig | null) => void;
  examQuestions: Question[];
  setExamQuestions: (questions: Question[]) => void;
  studentAnswers: Map<number, number>;
  setStudentAnswers: React.Dispatch<React.SetStateAction<Map<number, number>>>;
  score: number | null;
  setScore: (score: number | null) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [student, setStudent] = useState<Student | null>(null);
  const [view, setView] = useState<View>('login');
  const [examConfig, setExamConfig] = useState<ExamConfig | null>(null);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [studentAnswers, setStudentAnswers] = useState<Map<number, number>>(new Map());
  const [score, setScore] = useState<number | null>(null);

  const login = (studentData: Student) => {
    setStudent(studentData);
    setView('dashboard');
  };

  const logout = () => {
    setStudent(null);
    setView('login');
    resetExamState();
  };

  const resetExamState = () => {
    setExamConfig(null);
    setExamQuestions([]);
    setStudentAnswers(new Map());
    setScore(null);
  };
  
  const value = {
    student,
    login,
    logout,
    view,
    setView,
    examConfig,
    setExamConfig: (config: ExamConfig | null) => {
        resetExamState();
        setExamConfig(config);
    },
    examQuestions,
    setExamQuestions,
    studentAnswers,
    setStudentAnswers,
    score,
    setScore,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};